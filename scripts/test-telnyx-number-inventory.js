import assert from "node:assert/strict";
import test from "node:test";

import { releaseAdminTelnyxNumber, syncTelnyxInventoryNumber } from "../telnyx-phone-number-inventory.js";

const updatedAt = new Date("2026-01-01T00:00:00Z");
const syncStartedAt = new Date("2026-01-02T00:00:00Z");
const number = {
  id: 1,
  phoneNumber: "+13125550100",
  provider: "telnyx",
  providerNumberId: "1234",
  status: "active",
  numberType: "demo",
  businessProfileId: 42,
  updatedAt,
  metadata: { autoBuyTrialPhoneNumber: { source: "trial_claim" } },
};
const confirmation = {
  id: number.id,
  phoneNumber: number.phoneNumber,
  providerNumberId: number.providerNumberId,
  updatedAt: updatedAt.toISOString(),
  adminUserId: 3,
};

function mockInventory(existing) {
  const calls = [];
  const db = {
    async $transaction(work) { return work(db); },
    async $queryRaw() { calls.push(["lock"]); },
    voiceNumber: {
      async findUnique() { return existing; },
      async createMany(args) { calls.push(["create", args]); },
      async update(args) { calls.push(["update", args]); },
      async updateMany(args) {
        calls.push(["updateMany", args]);
        return { count: 1 };
      },
    },
    demoNumberAssignment: {
      async deleteMany(args) { calls.push(["detachDemos", args]); },
    },
  };
  return { db, calls };
}

test("releases the confirmed Telnyx resource before clearing local routing", async () => {
  const { db, calls } = mockInventory(number);
  const result = await releaseAdminTelnyxNumber(db, async (path, options) => {
    assert.equal(path, `/phone_numbers/${number.providerNumberId}`);
    assert.equal(options.method, "DELETE");
    assert.ok(options.signal);
    calls.push(["telnyx"]);
    return { data: { status: "deleted" } };
  }, confirmation);
  assert.deepEqual(result, { alreadyReleased: false });
  assert.deepEqual(calls.map(([name]) => name), ["lock", "telnyx", "detachDemos", "update"]);
  assert.deepEqual(calls[2][1], { where: { voiceNumberId: number.id } });
  const { data } = calls[3][1];
  assert.equal(data.status, "deleted");
  assert.equal(data.connectionId, null);
  assert.equal(data.businessProfileId, null);
  assert.equal(data.metadata.adminRelease.previousBusinessProfileId, 42);
  assert.deepEqual(data.metadata.autoBuyTrialPhoneNumber, number.metadata.autoBuyTrialPhoneNumber);
});

test("provider rejection or an unconfirmed response leaves local routing intact", async () => {
  for (const provider of [
    async () => { throw Object.assign(new Error("Deletion lock is enabled"), { status: 422 }); },
    async () => ({ data: { status: "active" } }),
    async () => ({}),
  ]) {
    const { db, calls } = mockInventory(number);
    await assert.rejects(releaseAdminTelnyxNumber(db, provider, confirmation), { statusCode: 502 });
    assert.deepEqual(calls, [["lock"]]);
  }
});

test("retries reconcile a number Telnyx has already removed", async () => {
  const { db, calls } = mockInventory(number);
  const missing = async (path, options) => {
    if (options.method === "DELETE") throw Object.assign(new Error("Phone number is missing"), { status: 404 });
    assert.equal(new URL(path, "https://example.com").searchParams.get("filter[phone_number]"), number.phoneNumber);
    return { data: [] };
  };
  assert.deepEqual(await releaseAdminTelnyxNumber(db, missing, confirmation), { alreadyReleased: true });
  assert.equal(calls.at(-1)[1].data.status, "deleted");
  const released = mockInventory({ ...number, status: "deleted" });
  const providerMustNotRun = async () => assert.fail("Unexpected provider call");
  assert.deepEqual(await releaseAdminTelnyxNumber(released.db, providerMustNotRun, confirmation), { alreadyReleased: true });
});

test("a 404 cannot hide another Telnyx purchase for the same phone number", async () => {
  const { db, calls } = mockInventory(number);
  const provider = async (_path, options) => {
    if (options.method === "DELETE") throw Object.assign(new Error("Missing carrier ID"), { status: 404 });
    return { data: [{ id: "replacement", phone_number: number.phoneNumber, status: "active" }] };
  };
  await assert.rejects(releaseAdminTelnyxNumber(db, provider, confirmation), { statusCode: 409 });
  assert.deepEqual(calls, [["lock"]]);
});

test("rejects mismatched or stale confirmation before calling Telnyx", async () => {
  for (const change of [{ phoneNumber: "+13125550101" }, { providerNumberId: "other" }, { updatedAt: "old" }]) {
    const { db, calls } = mockInventory(number);
    await assert.rejects(
      releaseAdminTelnyxNumber(db, async () => assert.fail("Unexpected provider call"), { ...confirmation, ...change }),
      { statusCode: 409 },
    );
    assert.deepEqual(calls, [["lock"]]);
  }
});

test("inventory ignores stale snapshots and restores repurchases without old assignments", async () => {
  const providerSnapshot = {
    id: number.providerNumberId,
    phone_number: number.phoneNumber,
    status: "active",
    updated_at: updatedAt.toISOString(),
  };
  const tombstone = {
    ...number,
    updatedAt: syncStartedAt,
    status: "deleted",
    metadata: { adminRelease: { releasedAt: syncStartedAt.toISOString() } },
  };
  const { db, calls } = mockInventory(tombstone);
  await syncTelnyxInventoryNumber(db, providerSnapshot, new Date(syncStartedAt.getTime() - 1000));
  await syncTelnyxInventoryNumber(db, providerSnapshot, syncStartedAt);
  await syncTelnyxInventoryNumber(db, { ...providerSnapshot, status: "deleted" }, syncStartedAt);
  assert.deepEqual(calls, []);

  await syncTelnyxInventoryNumber(db, { ...providerSnapshot, id: "repurchased" }, syncStartedAt);
  const [[operation, { where, data }]] = calls;
  assert.equal(operation, "updateMany");
  assert.deepEqual(where, { id: number.id, updatedAt: syncStartedAt });
  assert.equal(data.providerNumberId, "repurchased");
  assert.equal(data.status, "active");
  assert.equal(data.numberType, "regular");
  assert.equal(data.businessProfileId, null);
  assert.equal(data.label, null);
  assert.deepEqual(calls[1], ["detachDemos", { where: { voiceNumberId: number.id } }]);
});

test("sync detaches a matching number released outside RingPort", async () => {
  const { db, calls } = mockInventory(number);
  await syncTelnyxInventoryNumber(db, {
    id: number.providerNumberId,
    phone_number: number.phoneNumber,
    status: "deleted",
  }, syncStartedAt);
  assert.equal(calls[0][1].data.status, "deleted");
  assert.equal(calls[0][1].data.businessProfileId, null);
  assert.deepEqual(calls[1], ["detachDemos", { where: { voiceNumberId: number.id } }]);
});

test("only a newer purchase replaces an active record with a different Telnyx ID", async () => {
  const existing = { ...number, metadata: { purchased_at: updatedAt.toISOString() } };
  const { db, calls } = mockInventory(existing);
  const replacement = { id: "replacement", phone_number: number.phoneNumber, status: "active" };
  await syncTelnyxInventoryNumber(db, { ...replacement, purchased_at: "2025-12-31T00:00:00Z" }, syncStartedAt);
  assert.deepEqual(calls, []);

  await syncTelnyxInventoryNumber(db, { ...replacement, purchased_at: syncStartedAt.toISOString() }, syncStartedAt);
  assert.equal(calls[0][1].data.providerNumberId, "replacement");
  assert.equal(calls[0][1].data.businessProfileId, null);
  assert.deepEqual(calls[1], ["detachDemos", { where: { voiceNumberId: number.id } }]);
});
