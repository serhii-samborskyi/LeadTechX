import { isDeepStrictEqual } from "node:util";

function releaseError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode });
}

export async function releaseAdminTelnyxNumber(db, telnyxRequest, { id, phoneNumber, providerNumberId, updatedAt, adminUserId }) {
  if (!Number.isSafeInteger(id) || id <= 0) throw releaseError(400, "Invalid phone number ID.");
  return db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT "id" FROM "VoiceNumber" WHERE "id" = ${id} FOR UPDATE`;
    const number = await tx.voiceNumber.findUnique({ where: { id } });
    if (!number) throw releaseError(404, "Phone number was not found. Sync inventory and try again.");
    if (number.provider !== "telnyx" || !number.providerNumberId) {
      throw releaseError(400, "This number cannot be released through Telnyx.");
    }
    if (phoneNumber !== number.phoneNumber || providerNumberId !== number.providerNumberId) {
      throw releaseError(409, "The phone number changed. Sync inventory and try again.");
    }
    if (number.status === "deleted") return { alreadyReleased: true };
    if (updatedAt !== number.updatedAt.toISOString()) {
      throw releaseError(409, "The number changed since this page was loaded. Sync inventory and try again.");
    }

    let result;
    const signal = AbortSignal.timeout(8000);
    try {
      result = await telnyxRequest(`/phone_numbers/${encodeURIComponent(number.providerNumberId)}`, {
        method: "DELETE",
        signal,
      });
    } catch (error) {
      if (error.status !== 404) throw releaseError(502, `Telnyx could not confirm the release. ${error.message}`);
      const query = new URLSearchParams({ "filter[phone_number]": number.phoneNumber });
      const inventory = await telnyxRequest(`/phone_numbers?${query}`, { signal }).catch(() => null);
      if (!Array.isArray(inventory?.data)) throw releaseError(502, "Telnyx could not verify the number is off the account. Try again.");
      if (inventory.data.some((entry) => entry.phone_number === number.phoneNumber && entry.status !== "deleted")) {
        throw releaseError(409, "Telnyx still lists this phone number. Sync inventory and confirm the current number before releasing it.");
      }
    }
    if (result && result.data?.status !== "deleted") {
      throw releaseError(502, "Telnyx did not confirm the release. Try again.");
    }

    await tx.demoNumberAssignment.deleteMany({ where: { voiceNumberId: id } });
    await tx.voiceNumber.update({
      where: { id },
      data: {
        status: "deleted",
        businessProfileId: null,
        connectionId: null,
        metadata: {
          ...number.metadata,
          adminRelease: {
            releasedAt: new Date().toISOString(),
            providerUpdatedAt: result?.data?.updated_at || null,
            adminUserId,
            previousBusinessProfileId: number.businessProfileId,
          },
        },
      },
    });
    return { alreadyReleased: !result };
  }, { timeout: 15000 });
}

export async function syncTelnyxInventoryNumber(db, number, syncStartedAt) {
  if (!number.id || !number.phone_number) return;
  const existing = await db.voiceNumber.findUnique({ where: { phoneNumber: number.phone_number } });
  const deleted = number.status === "deleted";
  const data = {
    providerNumberId: number.id,
    phoneNumber: number.phone_number,
    status: number.status || "unknown",
    connectionId: number.connection_id || null,
    metadata: number,
  };
  if (!existing) {
    if (!deleted) await db.voiceNumber.createMany({ data, skipDuplicates: true });
    return;
  }
  if (existing.provider !== "telnyx" || existing.updatedAt > syncStartedAt) return;

  const sameProviderNumber = existing.providerNumberId === number.id;
  const providerUpdatedAt = Date.parse(number.updated_at);
  const previousProviderUpdate = Date.parse(existing.metadata?.updated_at);
  if (sameProviderNumber && providerUpdatedAt < previousProviderUpdate) return;

  if (deleted) {
    if (!sameProviderNumber || existing.status === "deleted") return;
    data.businessProfileId = null;
    data.connectionId = null;
  } else if (existing.status === "deleted") {
    const releasedAt = existing.metadata?.adminRelease?.providerUpdatedAt ||
      existing.metadata?.adminRelease?.releasedAt ||
      existing.metadata?.autoBuyTrialPhoneNumber?.releasedAt ||
      existing.updatedAt;
    if (sameProviderNumber && !(providerUpdatedAt > new Date(releasedAt).getTime())) return;
    data.numberType = "regular";
    data.label = null;
    data.businessProfileId = null;
  } else if (!sameProviderNumber) {
    const previousPurchase = Date.parse(existing.metadata?.purchased_at || existing.metadata?.created_at);
    const currentPurchase = Date.parse(number.purchased_at || number.created_at);
    if (!(currentPurchase > (previousPurchase || existing.createdAt.getTime()))) return;
    data.numberType = "regular";
    data.label = null;
    data.businessProfileId = null;
  } else {
    const trialLifecycle = existing.metadata?.autoBuyTrialPhoneNumber;
    if (trialLifecycle) data.metadata = { ...number, autoBuyTrialPhoneNumber: trialLifecycle };
    if (
      existing.status === data.status &&
      existing.connectionId === data.connectionId &&
      isDeepStrictEqual(existing.metadata, data.metadata)
    ) return;
  }

  const updated = await db.voiceNumber.updateMany({ where: { id: existing.id, updatedAt: existing.updatedAt }, data });
  if (updated.count && (deleted || !sameProviderNumber || existing.status === "deleted")) {
    await db.demoNumberAssignment.deleteMany({ where: { voiceNumberId: existing.id } });
  }
}
