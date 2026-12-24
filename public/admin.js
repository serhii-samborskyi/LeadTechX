const el = {
  auth: document.querySelector("#adminAuth"),
  app: document.querySelector("#adminApp"),
  loginForm: document.querySelector("#adminLoginForm"),
  email: document.querySelector("#adminEmail"),
  password: document.querySelector("#adminPassword"),
  loginError: document.querySelector("#adminLoginError"),
  logout: document.querySelector("#adminLogout"),
  tabs: document.querySelectorAll("[data-admin-tab]"),
  views: document.querySelectorAll("[data-admin-view]"),
  systemTabs: document.querySelectorAll("[data-system-tab]"),
  systemPanels: document.querySelectorAll("[data-system-panel]"),
  accountTabs: document.querySelectorAll("[data-account-tab]"),
  accountPanels: document.querySelectorAll("[data-account-panel]"),
  systemForm: document.querySelector("#systemForm"),
  systemStatus: document.querySelector("#systemStatus"),
  researchModel: document.querySelector("#systemResearchModel"),
  researchModelSelect: document.querySelector("#systemResearchModelSelect"),
  researchModelRateLimit: document.querySelector("#researchModelRateLimit"),
  liveModel: document.querySelector("#systemLiveModel"),
  liveModelSelect: document.querySelector("#systemLiveModelSelect"),
  liveModelRateLimit: document.querySelector("#liveModelRateLimit"),
  refreshModelOptions: document.querySelector("#refreshModelOptions"),
  modelOptionsStatus: document.querySelector("#modelOptionsStatus"),
  modelRateLimits: document.querySelector("#modelRateLimits"),
  platformBusinessRules: document.querySelector("#platformBusinessRules"),
  geminiApiKey: document.querySelector("#geminiApiKey"),
  placesApiKey: document.querySelector("#placesApiKey"),
  telnyxApiKey: document.querySelector("#telnyxApiKey"),
  telnyxPublicKey: document.querySelector("#telnyxPublicKey"),
  telnyxConnectionId: document.querySelector("#telnyxConnectionId"),
  googleCalendarClientId: document.querySelector("#googleCalendarClientId"),
  googleCalendarClientSecret: document.querySelector("#googleCalendarClientSecret"),
  googleCalendarCallbackUrl: document.querySelector("#googleCalendarCallbackUrl"),
  calendlyClientId: document.querySelector("#calendlyClientId"),
  calendlyClientSecret: document.querySelector("#calendlyClientSecret"),
  calendlyWebhookSigningKey: document.querySelector("#calendlyWebhookSigningKey"),
  calendlyCallbackUrl: document.querySelector("#calendlyCallbackUrl"),
  publicBaseUrl: document.querySelector("#publicBaseUrl"),
  trialDays: document.querySelector("#trialDays"),
  claimLinkDays: document.querySelector("#claimLinkDays"),
  trialCredits: document.querySelector("#trialCredits"),
  tokenUsd: document.querySelector("#tokenUsd"),
  lowBalanceTokens: document.querySelector("#lowBalanceTokens"),
  voiceMinuteCredits: document.querySelector("#voiceMinuteCredits"),
  geminiMinuteCredits: document.querySelector("#geminiMinuteCredits"),
  outboundCallCredits: document.querySelector("#outboundCallCredits"),
  messageCredits: document.querySelector("#messageCredits"),
  stripeSecretKey: document.querySelector("#stripeSecretKey"),
  stripeWebhookSecret: document.querySelector("#stripeWebhookSecret"),
  stripeCreditPackCredits: document.querySelector("#stripeCreditPackCredits"),
  annualPrepayDiscountPercent: document.querySelector("#annualPrepayDiscountPercent"),
  stripeWebhookUrl: document.querySelector("#stripeWebhookUrl"),
  copyStripeWebhookUrl: document.querySelector("#copyStripeWebhookUrl"),
  metaMessagingEnabled: document.querySelector("#metaMessagingEnabled"),
  metaAppId: document.querySelector("#metaAppId"),
  metaLoginConfigurationId: document.querySelector("#metaLoginConfigurationId"),
  metaGraphApiVersion: document.querySelector("#metaGraphApiVersion"),
  metaAppSecret: document.querySelector("#metaAppSecret"),
  metaWebhookVerifyToken: document.querySelector("#metaWebhookVerifyToken"),
  metaOAuthCallbackUrl: document.querySelector("#metaOAuthCallbackUrl"),
  metaMessagingWebhookUrl: document.querySelector("#metaMessagingWebhookUrl"),
  metaPixelId: document.querySelector("#metaPixelId"),
  metaAccessToken: document.querySelector("#metaAccessToken"),
  metaTestEventCode: document.querySelector("#metaTestEventCode"),
  tiktokPixelId: document.querySelector("#tiktokPixelId"),
  tiktokAccessToken: document.querySelector("#tiktokAccessToken"),
  redditPixelId: document.querySelector("#redditPixelId"),
  redditConversionAccessToken: document.querySelector("#redditConversionAccessToken"),
  redditTestId: document.querySelector("#redditTestId"),
  openAiAdsPixelId: document.querySelector("#openAiAdsPixelId"),
  openAiAdsCapiKey: document.querySelector("#openAiAdsCapiKey"),
  postbackWebhooks: document.querySelector("#postbackWebhooks"),
  addPostbackWebhook: document.querySelector("#addPostbackWebhook"),
  adEventRows: document.querySelector("#adEventRows"),
  blueBubblesWebhookUrl: document.querySelector("#blueBubblesWebhookUrl"),
  copyBlueBubblesWebhookUrl: document.querySelector("#copyBlueBubblesWebhookUrl"),
  planForm: document.querySelector("#planForm"),
  planId: document.querySelector("#planId"),
  planName: document.querySelector("#planName"),
  planSlug: document.querySelector("#planSlug"),
  planMonthlyPrice: document.querySelector("#planMonthlyPrice"),
  planMonthlyCredits: document.querySelector("#planMonthlyCredits"),
  planMaxPhoneNumbers: document.querySelector("#planMaxPhoneNumbers"),
  planMaxTransferTargets: document.querySelector("#planMaxTransferTargets"),
  planMaxUsers: document.querySelector("#planMaxUsers"),
  planSignupLimit: document.querySelector("#planSignupLimit"),
  planSignupWindowDays: document.querySelector("#planSignupWindowDays"),
  planSignupWindowEnabled: document.querySelector("#planSignupWindowEnabled"),
  planRestartSignupWindow: document.querySelector("#planRestartSignupWindow"),
  planSignupWindowStatus: document.querySelector("#planSignupWindowStatus"),
  planSupportLevel: document.querySelector("#planSupportLevel"),
  planStripePriceId: document.querySelector("#planStripePriceId"),
  planSortOrder: document.querySelector("#planSortOrder"),
  planDescription: document.querySelector("#planDescription"),
  planOutboundQualificationEnabled: document.querySelector("#planOutboundQualificationEnabled"),
  planSmartReviewsEnabled: document.querySelector("#planSmartReviewsEnabled"),
  planCallTransfersEnabled: document.querySelector("#planCallTransfersEnabled"),
  planLeadWebhookEnabled: document.querySelector("#planLeadWebhookEnabled"),
  planMessageInboxEnabled: document.querySelector("#planMessageInboxEnabled"),
  planAppointmentRemindersEnabled: document.querySelector("#planAppointmentRemindersEnabled"),
  planPrioritySupport: document.querySelector("#planPrioritySupport"),
  planAllowCreditTopups: document.querySelector("#planAllowCreditTopups"),
  planActive: document.querySelector("#planActive"),
  resetPlanButton: document.querySelector("#resetPlanButton"),
  installDefaultPlansButton: document.querySelector("#installDefaultPlansButton"),
  planMessage: document.querySelector("#planMessage"),
  planList: document.querySelector("#planList"),
  recordingRetentionDays: document.querySelector("#recordingRetentionDays"),
  demoNumberCapacity: document.querySelector("#demoNumberCapacity"),
  demoCallerLimit: document.querySelector("#demoCallerLimit"),
  fastAgentBuildsPerIpPerHour: document.querySelector("#fastAgentBuildsPerIpPerHour"),
  fastAgentWizardPercent: document.querySelector("#fastAgentWizardPercent"),
  trialPhoneNumberGraceDays: document.querySelector("#trialPhoneNumberGraceDays"),
  callSilenceWarningSeconds: document.querySelector("#callSilenceWarningSeconds"),
  callSilenceHangupSeconds: document.querySelector("#callSilenceHangupSeconds"),
  autoBuyTrialPhoneNumber: document.querySelector("#autoBuyTrialPhoneNumber"),
  trialReminderSteps: document.querySelector("#trialReminderSteps"),
  addTrialReminderStep: document.querySelector("#addTrialReminderStep"),
  restoreTrialReminderDefaults: document.querySelector("#restoreTrialReminderDefaults"),
  smtpHost: document.querySelector("#smtpHost"),
  smtpPort: document.querySelector("#smtpPort"),
  smtpSecure: document.querySelector("#smtpSecure"),
  smtpUsername: document.querySelector("#smtpUsername"),
  smtpPassword: document.querySelector("#smtpPassword"),
  smtpFromEmail: document.querySelector("#smtpFromEmail"),
  smtpFromName: document.querySelector("#smtpFromName"),
  emailTestRecipient: document.querySelector("#emailTestRecipient"),
  checkSmtpConnection: document.querySelector("#checkSmtpConnection"),
  sendTestEmail: document.querySelector("#sendTestEmail"),
  emailDiagnostics: document.querySelector("#emailDiagnostics"),
  createAccountForm: document.querySelector("#createAccountForm"),
  createAccountButton: document.querySelector("#createAccountButton"),
  accountSubscriptionPlan: document.querySelector("#accountSubscriptionPlan"),
  accountMessage: document.querySelector("#accountMessage"),
  accountList: document.querySelector("#accountList"),
  businessProfileSearch: document.querySelector("#businessProfileSearch"),
  businessProfileFrom: document.querySelector("#businessProfileFrom"),
  businessProfileTo: document.querySelector("#businessProfileTo"),
  applyBusinessProfileRange: document.querySelector("#applyBusinessProfileRange"),
  refreshBusinessProfiles: document.querySelector("#refreshBusinessProfiles"),
  businessProfilesMessage: document.querySelector("#businessProfilesMessage"),
  businessList: document.querySelector("#businessList"),
  trafficFrom: document.querySelector("#trafficFrom"),
  trafficTo: document.querySelector("#trafficTo"),
  applyTrafficRange: document.querySelector("#applyTrafficRange"),
  refreshTraffic: document.querySelector("#refreshTraffic"),
  trafficSummary: document.querySelector("#trafficSummary"),
  trafficExperiment: document.querySelector("#trafficExperiment"),
  trafficByDate: document.querySelector("#trafficByDate"),
  trafficByPlatform: document.querySelector("#trafficByPlatform"),
  trafficRegistrations: document.querySelector("#trafficRegistrations"),
  numberSearchForm: document.querySelector("#numberSearchForm"),
  numberCountry: document.querySelector("#numberCountry"),
  numberAreaCode: document.querySelector("#numberAreaCode"),
  numberLocality: document.querySelector("#numberLocality"),
  numberError: document.querySelector("#numberError"),
  numberReleaseStatus: document.querySelector("#numberReleaseStatus"),
  purchasedNumbersHeading: document.querySelector("#purchasedNumbersHeading"),
  numberResults: document.querySelector("#numberResults"),
  ownedNumbers: document.querySelector("#ownedNumbers"),
  syncNumbers: document.querySelector("#syncNumbers"),
  refreshCalls: document.querySelector("#refreshCalls"),
  callLogList: document.querySelector("#callLogList"),
  refreshAdminHealth: document.querySelector("#refreshAdminHealth"),
  adminHealthList: document.querySelector("#adminHealthList"),
  onboardingForm: document.querySelector("#onboardingForm"),
  onboardingStatus: document.querySelector("#onboardingStatus"),
  onboardingLookupUrl: document.querySelector("#onboardingLookupUrl"),
  onboardingVoiceName: document.querySelector("#onboardingVoiceName"),
  onboardingInstructions: document.querySelector("#onboardingInstructions"),
  onboardingRecordCalls: document.querySelector("#onboardingRecordCalls"),
  onboardingTranscription: document.querySelector("#onboardingTranscription"),
  messagePrimaryProvider: document.querySelector("#messagePrimaryProvider"),
  messageFailoverProvider: document.querySelector("#messageFailoverProvider"),
  blueBubblesBaseUrl: document.querySelector("#blueBubblesBaseUrl"),
  blueBubblesSendPath: document.querySelector("#blueBubblesSendPath"),
  blueBubblesPassword: document.querySelector("#blueBubblesPassword"),
  blueBubblesTestPhone: document.querySelector("#blueBubblesTestPhone"),
  blueBubblesTestMessage: document.querySelector("#blueBubblesTestMessage"),
  sendBlueBubblesTest: document.querySelector("#sendBlueBubblesTest"),
  refreshBlueBubblesReplies: document.querySelector("#refreshBlueBubblesReplies"),
  blueBubblesDiagnostics: document.querySelector("#blueBubblesDiagnostics"),
  blueBubblesReplies: document.querySelector("#blueBubblesReplies"),
  sentDmApiKey: document.querySelector("#sentDmApiKey"),
  sentDmTemplateId: document.querySelector("#sentDmTemplateId"),
  sentDmTemplateName: document.querySelector("#sentDmTemplateName"),
  sentDmProfileId: document.querySelector("#sentDmProfileId"),
  checkSentDm: document.querySelector("#checkSentDm"),
  sentDmDiagnostics: document.querySelector("#sentDmDiagnostics"),
  onboardingFrom: document.querySelector("#onboardingFrom"),
  onboardingTo: document.querySelector("#onboardingTo"),
  applyOnboardingRange: document.querySelector("#applyOnboardingRange"),
  refreshOnboarding: document.querySelector("#refreshOnboarding"),
  onboardingList: document.querySelector("#onboardingList"),
  onboardingFunnel: document.querySelector("#onboardingFunnel"),
};

let businesses = [];
let purchasedNumbers = [];
let numberLoadVersion = 0;
const releasingNumbers = new Set();
let subscriptionPlans = [];
let savedBlueBubblesWebhookPassword = "";
let modelRateLimits = [];
let trialReminderDefaults = [];
let adEventDefinitions = [];
let adEventConfig = {};
let businessProfileRange = "all";
let businessProfileSearchTimer = null;
let trafficRange = "today";
let onboardingRange = "all";
const DEFAULT_POSTBACK_EVENTS = ["trial_started", "paid_plan", "credit_topup"];
const DEFAULT_POSTBACK_PARAM_KEYS =
  "utm_source,utm_medium,utm_campaign,utm_content,utm_term,utm_id,fbclid,ttclid,rdt_cid,gclid,gbraid,wbraid,msclkid,click_id,subid,sub_id,external_id,lead_id";

async function api(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

function secretState(id, state) {
  const node = document.querySelector(`#${id}State`);
  node.textContent = state.configured
    ? `Configured from ${state.source}${state.hint ? `, ending in ${state.hint}` : ""}`
    : "Not configured";
  node.className = state.configured ? "configured" : "missing";
}

function comparableModelId(value) {
  return String(value || "").trim().replace(/^models\//, "");
}

function modelLabel(option) {
  const source = option.source === "api" ? "available" : option.source === "current" ? "current" : "default";
  return `${option.label || option.id} (${source})`;
}

function populateModelSelect(select, input, options, currentValue) {
  select.innerHTML = "";
  const currentComparable = comparableModelId(currentValue);
  let matched = false;
  for (const option of options || []) {
    const node = document.createElement("option");
    node.value = option.id;
    node.textContent = modelLabel(option);
    if (comparableModelId(option.id) === currentComparable) {
      node.selected = true;
      matched = true;
      input.value = option.id;
    }
    select.appendChild(node);
  }
  const custom = document.createElement("option");
  custom.value = "__custom__";
  custom.textContent = "Other / custom model";
  custom.selected = !matched;
  select.appendChild(custom);
  if (!matched) input.value = currentValue || "";
  syncCustomModelInput(select, input);
}

function syncCustomModelInput(select, input) {
  const custom = select.value === "__custom__";
  input.hidden = !custom;
  if (!custom) input.value = select.value;
}

function modelRateLimitFor(model) {
  const comparable = comparableModelId(model);
  return modelRateLimits.filter((item) => comparableModelId(item.model) === comparable);
}

function modelLimitSummary(model) {
  const hits = modelRateLimitFor(model);
  if (!hits.length) return "No rate-limit errors recorded for this model since server restart.";
  const count = hits.reduce((total, item) => total + Number(item.count || 0), 0);
  const latest = hits[0];
  return `${count} rate-limit hit${count === 1 ? "" : "s"} since restart. Last: ${new Date(latest.lastAt).toLocaleString()}.`;
}

function renderModelRateLimits() {
  el.researchModelRateLimit.textContent = modelLimitSummary(el.researchModel.value);
  el.liveModelRateLimit.textContent = modelLimitSummary(el.liveModel.value);
  el.modelRateLimits.innerHTML = "";
  if (!modelRateLimits.length) {
    el.modelRateLimits.textContent = "No model rate-limit errors recorded since the server started.";
    return;
  }
  for (const hit of modelRateLimits) {
    const row = document.createElement("div");
    row.className = "model-rate-limit-row";
    row.innerHTML = "<strong></strong><span></span><small></small>";
    row.querySelector("strong").textContent = hit.model;
    row.querySelector("span").textContent = `${hit.operation} · ${hit.count} hit${Number(hit.count) === 1 ? "" : "s"} · ${new Date(hit.lastAt).toLocaleString()}`;
    row.querySelector("small").textContent = hit.lastMessage || "No provider message returned.";
    el.modelRateLimits.appendChild(row);
  }
}

function adEventValue(key, platform, field, fallback = "") {
  return adEventConfig?.[key]?.[platform]?.[field] ?? fallback;
}

function adEventRootValue(key, field, fallback = "") {
  return adEventConfig?.[key]?.[field] ?? fallback;
}

function renderAdEventRows(definitions = [], config = {}) {
  adEventDefinitions = definitions;
  adEventConfig = config || {};
  el.adEventRows.innerHTML = "";
  if (!definitions.length) {
    el.adEventRows.textContent = "No ad events are configured.";
    return;
  }
  const header = document.createElement("div");
  header.className = "ad-event-row ad-event-header";
  header.innerHTML = "<span>Event</span><span>Meta</span><span>TikTok</span><span>Reddit</span><span>OpenAI Ads</span>";
  el.adEventRows.appendChild(header);
  for (const definition of definitions) {
    const row = document.createElement("div");
    row.className = "ad-event-row";
    row.dataset.adEventKey = definition.key;

    const eventCell = document.createElement("div");
    eventCell.className = "ad-event-name";
    const title = document.createElement("strong");
    title.textContent = definition.label;
    const description = document.createElement("small");
    description.textContent = definition.description || definition.key;
    const enabledLabel = document.createElement("label");
    enabledLabel.className = "check-label";
    const enabled = document.createElement("input");
    enabled.type = "checkbox";
    enabled.dataset.adEnabled = "true";
    enabled.checked = adEventConfig?.[definition.key]?.enabled !== false;
    enabledLabel.append(enabled, " Enabled");
    const parameterGrid = document.createElement("div");
    parameterGrid.className = "ad-event-parameters";
    const valueLabel = document.createElement("label");
    valueLabel.textContent = "Default value";
    const value = document.createElement("input");
    value.type = "number";
    value.min = "0";
    value.step = "0.01";
    value.dataset.adValue = "true";
    const configuredValue = adEventRootValue(definition.key, "value", "");
    value.value = configuredValue === null || configuredValue === undefined ? "" : configuredValue;
    valueLabel.appendChild(value);
    const currencyLabel = document.createElement("label");
    currencyLabel.textContent = "Currency";
    const currency = document.createElement("input");
    currency.maxLength = 3;
    currency.autocomplete = "off";
    currency.dataset.adCurrency = "true";
    currency.value = adEventRootValue(definition.key, "currency", "").toString().toUpperCase();
    currencyLabel.appendChild(currency);
    parameterGrid.append(valueLabel, currencyLabel);
    eventCell.append(title, description, enabledLabel, parameterGrid);

    const platformCell = (platform, fallbackEventName) => {
      const cell = document.createElement("div");
      cell.className = "ad-platform-event-cell";
      const eventNameLabel = document.createElement("label");
      eventNameLabel.textContent = "Event name";
      const eventName = document.createElement("input");
      eventName.dataset.adEventName = platform;
      eventName.value = adEventValue(definition.key, platform, "eventName", fallbackEventName);
      eventNameLabel.appendChild(eventName);

      const toggles = document.createElement("div");
      toggles.className = "ad-event-toggles";
      const browserLabel = document.createElement("label");
      browserLabel.className = "check-label";
      const browser = document.createElement("input");
      browser.type = "checkbox";
      browser.dataset.adToggle = `${platform}-browser`;
      browser.checked = Boolean(adEventValue(definition.key, platform, "browser", false));
      browserLabel.append(browser, " Browser Pixel");

      const capiLabel = document.createElement("label");
      capiLabel.className = "check-label";
      const capi = document.createElement("input");
      capi.type = "checkbox";
      capi.dataset.adToggle = `${platform}-capi`;
      capi.checked = Boolean(adEventValue(definition.key, platform, "capi", false));
      capiLabel.append(capi, platform === "tiktok" ? " Events API" : " CAPI");
      toggles.append(browserLabel, capiLabel);
      cell.append(eventNameLabel, toggles);
      return cell;
    };

    row.append(
      eventCell,
      platformCell("meta", definition.metaEventName || "Lead"),
      platformCell("tiktok", definition.tiktokEventName || "SubmitForm"),
      platformCell("reddit", definition.redditEventName || "Lead"),
      platformCell("openai", definition.openAiEventName || "lead_created"),
    );
    el.adEventRows.appendChild(row);
  }
}

function collectAdEventConfig() {
  const config = {};
  for (const row of el.adEventRows.querySelectorAll("[data-ad-event-key]")) {
    const key = row.dataset.adEventKey;
    const valueInput = row.querySelector("[data-ad-value]")?.value.trim();
    const currencyInput = row.querySelector("[data-ad-currency]")?.value.trim().toUpperCase();
    config[key] = {
      enabled: Boolean(row.querySelector("[data-ad-enabled]")?.checked),
      value: valueInput === "" ? null : Number(valueInput),
      currency: currencyInput,
      meta: {
        eventName: row.querySelector('[data-ad-event-name="meta"]')?.value.trim() || "Lead",
        browser: Boolean(row.querySelector('[data-ad-toggle="meta-browser"]')?.checked),
        capi: Boolean(row.querySelector('[data-ad-toggle="meta-capi"]')?.checked),
      },
      tiktok: {
        eventName: row.querySelector('[data-ad-event-name="tiktok"]')?.value.trim() || "SubmitForm",
        browser: Boolean(row.querySelector('[data-ad-toggle="tiktok-browser"]')?.checked),
        capi: Boolean(row.querySelector('[data-ad-toggle="tiktok-capi"]')?.checked),
      },
      reddit: {
        eventName: row.querySelector('[data-ad-event-name="reddit"]')?.value.trim() || "Lead",
        browser: Boolean(row.querySelector('[data-ad-toggle="reddit-browser"]')?.checked),
        capi: Boolean(row.querySelector('[data-ad-toggle="reddit-capi"]')?.checked),
      },
      openai: {
        eventName: row.querySelector('[data-ad-event-name="openai"]')?.value.trim() || "lead_created",
        browser: Boolean(row.querySelector('[data-ad-toggle="openai-browser"]')?.checked),
        capi: Boolean(row.querySelector('[data-ad-toggle="openai-capi"]')?.checked),
      },
    };
  }
  return config;
}

function normalizePostbackEvents(value) {
  if (Array.isArray(value)) return value.map((item) => String(item || "").trim()).filter(Boolean);
  if (value && typeof value === "object") {
    return Object.entries(value)
      .filter(([, enabled]) => Boolean(enabled))
      .map(([key]) => key);
  }
  if (typeof value === "string" && value.trim()) return value.split(",").map((item) => item.trim()).filter(Boolean);
  return DEFAULT_POSTBACK_EVENTS;
}

function newPostbackId() {
  return globalThis.crypto?.randomUUID?.() || `postback-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function defaultPostbackWebhook(index = 0) {
  return {
    id: newPostbackId(),
    name: `Postback ${index + 1}`,
    enabled: true,
    url: "",
    method: "GET",
    events: [...DEFAULT_POSTBACK_EVENTS],
    paramKeys: DEFAULT_POSTBACK_PARAM_KEYS,
    includeAllParams: true,
    includeEmail: true,
    includePhone: false,
  };
}

function postbackWebhookCard(webhook, index) {
  const config = { ...defaultPostbackWebhook(index), ...(webhook || {}) };
  config.events = normalizePostbackEvents(config.events);
  const card = document.createElement("section");
  card.className = "postback-webhook-card";
  card.dataset.postbackId = String(config.id || newPostbackId());
  card.innerHTML = `
    <div class="postback-webhook-heading">
      <label>Destination name<input data-postback-field="name" maxlength="80" placeholder="Primary tracker" /></label>
      <button class="danger-button" data-remove-postback type="button">Remove</button>
    </div>
    <div class="form-grid secret-grid messaging-card-grid">
      <label class="check-label"><input data-postback-field="enabled" type="checkbox" /> Enable this postback</label>
      <label>Method<select data-postback-field="method"><option value="POST">POST JSON</option><option value="GET">GET query string</option></select></label>
      <label class="wide-field">Postback URL<input data-postback-field="url" type="url" placeholder="https://tracker.example.com/postback" /></label>
      <div class="postback-event-options wide-field">
        <strong>Send postback for</strong>
        <label class="check-label"><input data-postback-event="trial_started" type="checkbox" /> Trial started</label>
        <label class="check-label"><input data-postback-event="paid_plan" type="checkbox" /> Paid plan</label>
        <label class="check-label"><input data-postback-event="credit_topup" type="checkbox" /> Credit top-up</label>
      </div>
      <label class="wide-field postback-param-field">URL variables to forward<textarea data-postback-field="paramKeys" rows="3" placeholder="utm_source, fbclid, ttclid, rdt_cid, click_id"></textarea><small>Comma or line separated. Turn on all variables when this tracker needs the full registration query string.</small></label>
      <label class="check-label"><input data-postback-field="includeAllParams" type="checkbox" /> Forward all URL variables</label>
      <label class="check-label"><input data-postback-field="includeEmail" type="checkbox" /> Include customer email when available</label>
      <label class="check-label"><input data-postback-field="includePhone" type="checkbox" /> Include phone when available</label>
    </div>
  `;
  card.querySelector('[data-postback-field="name"]').value = config.name || `Postback ${index + 1}`;
  card.querySelector('[data-postback-field="enabled"]').checked = Boolean(config.enabled);
  card.querySelector('[data-postback-field="url"]').value = config.url || "";
  card.querySelector('[data-postback-field="method"]').value = config.method === "GET" ? "GET" : "POST";
  card.querySelector('[data-postback-field="paramKeys"]').value = config.paramKeys || DEFAULT_POSTBACK_PARAM_KEYS;
  card.querySelector('[data-postback-field="includeAllParams"]').checked = Boolean(config.includeAllParams);
  card.querySelector('[data-postback-field="includeEmail"]').checked = config.includeEmail !== false;
  card.querySelector('[data-postback-field="includePhone"]').checked = Boolean(config.includePhone);
  for (const input of card.querySelectorAll("[data-postback-event]")) {
    input.checked = config.events.includes(input.dataset.postbackEvent);
  }
  card.querySelector("[data-remove-postback]").addEventListener("click", () => {
    card.remove();
    renderPostbackEmptyState();
  });
  return card;
}

function renderPostbackEmptyState() {
  el.postbackWebhooks.querySelector(".postback-empty-state")?.remove();
  if (el.postbackWebhooks.querySelector(".postback-webhook-card")) return;
  const empty = document.createElement("p");
  empty.className = "postback-empty-state";
  empty.textContent = "No postback destinations yet. Add one to send conversions to an external tracker.";
  el.postbackWebhooks.appendChild(empty);
}

function addPostbackWebhook(webhook = null) {
  const cards = el.postbackWebhooks.querySelectorAll(".postback-webhook-card");
  if (cards.length >= 20) {
    el.systemStatus.textContent = "You can configure up to 20 postback destinations.";
    return;
  }
  el.postbackWebhooks.querySelector(".postback-empty-state")?.remove();
  const card = postbackWebhookCard(webhook || defaultPostbackWebhook(cards.length), cards.length);
  el.postbackWebhooks.appendChild(card);
  if (!webhook) card.querySelector('[data-postback-field="name"]').focus();
}

function renderPostbackWebhooks(webhooks) {
  el.postbackWebhooks.replaceChildren();
  const entries = Array.isArray(webhooks) ? webhooks : [];
  entries.forEach((webhook) => addPostbackWebhook(webhook));
  renderPostbackEmptyState();
}

function collectPostbackWebhooks() {
  return [...el.postbackWebhooks.querySelectorAll(".postback-webhook-card")].map((card, index) => {
    const field = (name) => card.querySelector(`[data-postback-field="${name}"]`);
    return {
      id: card.dataset.postbackId || newPostbackId(),
      name: field("name").value.trim() || `Postback ${index + 1}`,
      enabled: field("enabled").checked,
      url: field("url").value.trim(),
      method: field("method").value,
      events: [...card.querySelectorAll("[data-postback-event]:checked")].map((input) => input.dataset.postbackEvent),
      paramKeys: field("paramKeys").value,
      includeAllParams: field("includeAllParams").checked,
      includeEmail: field("includeEmail").checked,
      includePhone: field("includePhone").checked,
    };
  });
}

async function loadModelOptions() {
  el.modelOptionsStatus.textContent = "Loading model list...";
  try {
    const data = await api("/api/admin/models");
    modelRateLimits = data.rateLimits || [];
    populateModelSelect(el.researchModelSelect, el.researchModel, data.researchModels || [], el.researchModel.value);
    populateModelSelect(el.liveModelSelect, el.liveModel, data.liveModels || [], el.liveModel.value);
    renderModelRateLimits();
    el.modelOptionsStatus.textContent = data.error
      ? `Using default list: ${data.error}`
      : `Model list loaded from ${data.source === "api" ? "provider API" : "defaults"}.`;
  } catch (error) {
    modelRateLimits = [];
    populateModelSelect(el.researchModelSelect, el.researchModel, [], el.researchModel.value);
    populateModelSelect(el.liveModelSelect, el.liveModel, [], el.liveModel.value);
    renderModelRateLimits();
    el.modelOptionsStatus.textContent = error.message;
  }
}

function trialReminderTimingLabel(offsetDays) {
  const days = Math.abs(Number(offsetDays || 0));
  if (!days) return "On the trial end date";
  return `${days} day${days === 1 ? "" : "s"} ${Number(offsetDays) < 0 ? "before" : "after"} trial end`;
}

function trialReminderInput(labelText, field, value, options = {}) {
  const label = document.createElement("label");
  if (options.wide) label.classList.add("wide-field");
  label.append(document.createTextNode(labelText));
  const input = options.textarea ? document.createElement("textarea") : document.createElement("input");
  input.dataset.field = field;
  if (options.textarea) input.rows = options.rows || 4;
  else input.type = options.type || "text";
  if (options.min !== undefined) input.min = String(options.min);
  if (options.max !== undefined) input.max = String(options.max);
  input.value = value ?? "";
  label.appendChild(input);
  if (options.help) {
    const help = document.createElement("small");
    help.textContent = options.help;
    label.appendChild(help);
  }
  return label;
}

function trialReminderToggle(labelText, field, checked) {
  const label = document.createElement("label");
  label.className = "check-label trial-reminder-toggle";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.dataset.field = field;
  input.checked = Boolean(checked);
  label.append(input, document.createTextNode(labelText));
  return label;
}

function updateTrialReminderStepSummary(stepElement) {
  const label = stepElement.querySelector('[data-field="label"]')?.value.trim() || "Untitled reminder";
  const amount = Math.max(0, Number(stepElement.querySelector('[data-field="offsetAmount"]')?.value || 0));
  const direction = stepElement.querySelector('[data-field="offsetDirection"]')?.value || "after";
  const offsetDays = amount === 0 ? 0 : direction === "before" ? -amount : amount;
  stepElement.querySelector("[data-reminder-title]").textContent = label;
  stepElement.querySelector("[data-reminder-timing]").textContent = trialReminderTimingLabel(offsetDays);
  stepElement.classList.toggle("disabled", !stepElement.querySelector('[data-field="enabled"]')?.checked);
}

function createTrialReminderStep(step = {}, index = 0) {
  const details = document.createElement("details");
  details.className = "trial-reminder-step";
  details.dataset.key = String(step.key || `trial_step_${Date.now()}_${index + 1}`);

  const summary = document.createElement("summary");
  const summaryText = document.createElement("span");
  const title = document.createElement("strong");
  title.dataset.reminderTitle = "";
  const timing = document.createElement("span");
  timing.dataset.reminderTiming = "";
  summaryText.append(title, timing);
  const status = document.createElement("span");
  status.className = "trial-reminder-step-status";
  status.textContent = step.enabled === false ? "Off" : "Active";
  summary.append(summaryText, status);

  const body = document.createElement("div");
  body.className = "trial-reminder-step-body";
  const toggles = document.createElement("div");
  toggles.className = "trial-reminder-toggles";
  toggles.append(
    trialReminderToggle("Enable reminder", "enabled", step.enabled !== false),
    trialReminderToggle("Send email", "emailEnabled", step.emailEnabled !== false),
    trialReminderToggle("Send text when owner opted in", "textEnabled", step.textEnabled !== false),
  );

  const grid = document.createElement("div");
  grid.className = "form-grid trial-reminder-grid";
  const labelInput = trialReminderInput("Admin label", "label", step.label || `Trial reminder ${index + 1}`);
  const timingField = document.createElement("div");
  timingField.className = "trial-reminder-timing-field";
  const timingLabel = document.createElement("span");
  timingLabel.textContent = "Send timing";
  const timingControls = document.createElement("div");
  const amount = document.createElement("input");
  amount.type = "number";
  amount.min = "0";
  amount.max = "180";
  amount.dataset.field = "offsetAmount";
  amount.value = String(Math.abs(Number(step.offsetDays || 0)));
  const direction = document.createElement("select");
  direction.dataset.field = "offsetDirection";
  direction.innerHTML = '<option value="before">days before trial end</option><option value="after">days after trial end</option>';
  direction.value = Number(step.offsetDays || 0) < 0 ? "before" : "after";
  timingControls.append(amount, direction);
  timingField.append(timingLabel, timingControls);
  grid.append(
    labelInput,
    timingField,
    trialReminderInput("Email subject", "subject", step.subject || "RingPort trial reminder", { wide: true }),
    trialReminderInput("Email message", "emailBody", step.emailBody || "", { textarea: true, rows: 6, wide: true }),
    trialReminderInput("Text message", "textBody", step.textBody || "", {
      textarea: true,
      rows: 3,
      wide: true,
      help: "Keep this concise. The messaging provider may split longer texts.",
    }),
  );

  const actions = document.createElement("div");
  actions.className = "trial-reminder-step-actions";
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "danger-button";
  remove.dataset.removeTrialReminder = "";
  remove.innerHTML = '<i data-lucide="trash-2"></i> Remove reminder';
  actions.appendChild(remove);
  body.append(toggles, grid, actions);
  details.append(summary, body);
  details.addEventListener("input", () => {
    status.textContent = details.querySelector('[data-field="enabled"]')?.checked ? "Active" : "Off";
    updateTrialReminderStepSummary(details);
  });
  details.addEventListener("change", () => {
    status.textContent = details.querySelector('[data-field="enabled"]')?.checked ? "Active" : "Off";
    updateTrialReminderStepSummary(details);
  });
  updateTrialReminderStepSummary(details);
  return details;
}

function renderTrialReminderSteps(steps = []) {
  if (!el.trialReminderSteps) return;
  el.trialReminderSteps.innerHTML = "";
  steps.forEach((step, index) => el.trialReminderSteps.appendChild(createTrialReminderStep(step, index)));
  if (!steps.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No trial reminders are configured. Add a reminder or restore the default chain.";
    el.trialReminderSteps.appendChild(empty);
  }
  window.lucide?.createIcons();
}

function collectTrialReminderSteps() {
  return Array.from(el.trialReminderSteps?.querySelectorAll(".trial-reminder-step") || []).map((step, index) => {
    const value = (field) => step.querySelector(`[data-field="${field}"]`);
    const amount = Math.max(0, Math.min(180, Math.round(Number(value("offsetAmount")?.value || 0))));
    const direction = value("offsetDirection")?.value || "after";
    return {
      key: step.dataset.key || `trial_step_${Date.now()}_${index + 1}`,
      label: value("label")?.value.trim() || `Trial reminder ${index + 1}`,
      offsetDays: amount === 0 ? 0 : direction === "before" ? -amount : amount,
      enabled: Boolean(value("enabled")?.checked),
      emailEnabled: Boolean(value("emailEnabled")?.checked),
      textEnabled: Boolean(value("textEnabled")?.checked),
      subject: value("subject")?.value.trim() || "RingPort trial reminder",
      emailBody: value("emailBody")?.value.trim() || "",
      textBody: value("textBody")?.value.trim() || "",
    };
  });
}

async function loadSystem() {
  const [data] = await Promise.all([api("/api/admin/settings"), loadPlans()]);
  el.researchModel.value = data.settings.researchModel;
  el.liveModel.value = data.settings.liveModel;
  el.platformBusinessRules.value = data.settings.platformBusinessRules || "";
  el.publicBaseUrl.value = data.publicBaseUrl;
  await loadModelOptions();
  setSavedBlueBubblesWebhookPassword(data.webhooks?.blueBubblesReplies || "");
  for (const key of [
    "trialDays",
    "claimLinkDays",
    "trialCredits",
    "tokenUsd",
    "lowBalanceTokens",
    "voiceMinuteCredits",
    "geminiMinuteCredits",
    "outboundCallCredits",
    "messageCredits",
    "stripeCreditPackCredits",
    "annualPrepayDiscountPercent",
    "recordingRetentionDays",
    "demoNumberCapacity",
    "demoCallerLimit",
    "fastAgentBuildsPerIpPerHour",
    "fastAgentWizardPercent",
    "trialPhoneNumberGraceDays",
    "callSilenceWarningSeconds",
    "callSilenceHangupSeconds",
    "smtpHost",
    "smtpPort",
    "smtpFromEmail",
    "smtpFromName",
    "messagePrimaryProvider",
    "messageFailoverProvider",
    "blueBubblesBaseUrl",
    "blueBubblesSendPath",
    "sentDmTemplateId",
    "sentDmTemplateName",
    "sentDmProfileId",
    "metaAppId",
    "metaLoginConfigurationId",
    "metaGraphApiVersion",
    "googleCalendarClientId",
    "calendlyClientId",
    "metaPixelId",
    "metaTestEventCode",
    "tiktokPixelId",
    "redditPixelId",
    "redditTestId",
    "openAiAdsPixelId",
  ]) {
    el[key].value = data.settings[key] ?? "";
  }
  renderPostbackWebhooks(data.settings.postbackWebhooks);
  renderAdEventRows(data.adEvents?.definitions || [], data.adEvents?.config || {});
  el.smtpSecure.checked = Boolean(data.settings.smtpSecure);
  el.autoBuyTrialPhoneNumber.checked = Boolean(data.settings.autoBuyTrialPhoneNumber);
  trialReminderDefaults = Array.isArray(data.trialReminderDefaults) ? data.trialReminderDefaults : [];
  renderTrialReminderSteps(data.settings.trialReminderSteps || trialReminderDefaults);
  el.metaMessagingEnabled.checked = Boolean(data.settings.metaMessagingEnabled);
  secretState("geminiApiKey", data.secrets.geminiApiKey);
  secretState("placesApiKey", data.secrets.placesApiKey);
  secretState("telnyxApiKey", data.secrets.telnyxApiKey);
  secretState("telnyxPublicKey", data.secrets.telnyxPublicKey);
  secretState("telnyxConnectionId", data.secrets.telnyxConnectionId);
  secretState("smtpUsername", data.secrets.smtpUsername);
  secretState("smtpPassword", data.secrets.smtpPassword);
  secretState("stripeSecretKey", data.secrets.stripeSecretKey);
  secretState("stripeWebhookSecret", data.secrets.stripeWebhookSecret);
  secretState("metaAppSecret", data.secrets.metaAppSecret);
  secretState("metaWebhookVerifyToken", data.secrets.metaWebhookVerifyToken);
  secretState("googleCalendarClientSecret", data.secrets.googleCalendarClientSecret);
  secretState("calendlyClientSecret", data.secrets.calendlyClientSecret);
  secretState("calendlyWebhookSigningKey", data.secrets.calendlyWebhookSigningKey);
  secretState("metaAccessToken", data.secrets.metaAccessToken);
  secretState("tiktokAccessToken", data.secrets.tiktokAccessToken);
  secretState("redditConversionAccessToken", data.secrets.redditConversionAccessToken);
  secretState("openAiAdsCapiKey", data.secrets.openAiAdsCapiKey);
  secretState("blueBubblesPassword", data.secrets.blueBubblesPassword);
  secretState("sentDmApiKey", data.secrets.sentDmApiKey);
  if (!el.emailTestRecipient.value && el.smtpFromEmail.value) el.emailTestRecipient.value = el.smtpFromEmail.value;
  if (data.secrets.sentDmApiKey.configured) {
    loadSentDmDiagnostics().catch((error) => {
      el.sentDmDiagnostics.textContent = error.message;
    });
  } else {
    el.sentDmDiagnostics.textContent = "Sent.dm API key is not configured.";
  }
  loadBlueBubblesReplies().catch((error) => {
    el.blueBubblesReplies.textContent = error.message;
  });
  refreshSystemWebhookUrls();
}

function stripeWebhookEndpoint(baseUrl = el.publicBaseUrl.value) {
  const cleanBaseUrl = String(baseUrl || "").trim().replace(/\/+$/, "");
  return cleanBaseUrl ? `${cleanBaseUrl}/webhooks/stripe` : "";
}

function setSavedBlueBubblesWebhookPassword(webhookUrl) {
  savedBlueBubblesWebhookPassword = "";
  try {
    savedBlueBubblesWebhookPassword = new URL(String(webhookUrl || "")).searchParams.get("password") || "";
  } catch {
    savedBlueBubblesWebhookPassword = "";
  }
}

function blueBubblesWebhookEndpoint(baseUrl = el.publicBaseUrl.value) {
  const cleanBaseUrl = String(baseUrl || "").trim().replace(/\/+$/, "");
  if (!cleanBaseUrl) return "";
  const password = el.blueBubblesPassword.value.trim() || savedBlueBubblesWebhookPassword;
  return `${cleanBaseUrl}/webhooks/bluebubbles${password ? `?password=${encodeURIComponent(password)}` : ""}`;
}

function refreshStripeWebhookUrl() {
  const webhookUrl = stripeWebhookEndpoint();
  el.stripeWebhookUrl.value = webhookUrl;
  el.copyStripeWebhookUrl.disabled = !webhookUrl;
}

function refreshBlueBubblesWebhookUrl() {
  const hasPassword = Boolean(el.blueBubblesPassword.value.trim() || savedBlueBubblesWebhookPassword);
  const webhookUrl = hasPassword ? blueBubblesWebhookEndpoint() : "";
  el.blueBubblesWebhookUrl.value = webhookUrl;
  el.copyBlueBubblesWebhookUrl.disabled = !webhookUrl;
}

function refreshSystemWebhookUrls() {
  refreshStripeWebhookUrl();
  refreshBlueBubblesWebhookUrl();
  const baseUrl = String(el.publicBaseUrl.value || "").trim().replace(/\/+$/, "");
  el.metaOAuthCallbackUrl.value = baseUrl ? `${baseUrl}/api/meta/oauth/callback` : "";
  if (el.googleCalendarCallbackUrl) el.googleCalendarCallbackUrl.value = baseUrl ? `${baseUrl}/api/calendar/oauth/google_calendar/callback` : "";
  if (el.calendlyCallbackUrl) el.calendlyCallbackUrl.value = baseUrl ? `${baseUrl}/api/calendar/oauth/calendly/callback` : "";
  el.metaMessagingWebhookUrl.value = baseUrl ? `${baseUrl}/webhooks/meta` : "";
}

async function copyWebhookUrl(input, button, emptyMessage) {
  const webhookUrl = input.value.trim();
  if (!webhookUrl) {
    el.systemStatus.textContent = emptyMessage;
    return;
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(webhookUrl);
  } else {
    input.select();
    document.execCommand("copy");
    input.setSelectionRange(0, 0);
  }
  const original = button.innerHTML;
  button.innerHTML = `<i data-lucide="check"></i> Copied`;
  window.lucide?.createIcons();
  setTimeout(() => {
    button.innerHTML = original;
    window.lucide?.createIcons();
  }, 1400);
}

async function copyStripeWebhookUrl() {
  await copyWebhookUrl(el.stripeWebhookUrl, el.copyStripeWebhookUrl, "Set Public base URL first.");
}

async function copyBlueBubblesWebhookUrl() {
  await copyWebhookUrl(el.blueBubblesWebhookUrl, el.copyBlueBubblesWebhookUrl, "Set Public base URL first.");
}

function blueBubblesDiagnosticPayload() {
  return {
    blueBubblesBaseUrl: el.blueBubblesBaseUrl.value,
    blueBubblesSendPath: el.blueBubblesSendPath.value,
    blueBubblesPassword: el.blueBubblesPassword.value,
    toPhone: el.blueBubblesTestPhone.value,
    message: el.blueBubblesTestMessage.value,
  };
}

function renderBlueBubblesDiagnostic(data) {
  el.blueBubblesDiagnostics.innerHTML = "";
  const summary = document.createElement("p");
  summary.className = data.ok ? "form-message success" : "form-message error";
  summary.textContent = data.message || (data.ok ? "BlueBubbles diagnostic passed." : "BlueBubbles diagnostic failed.");
  el.blueBubblesDiagnostics.appendChild(summary);
  const details = [];
  if (data.toPhone) details.push(`To: ${data.toPhone}`);
  if (data.blueBubblesAttempt) details.push(`Send mode: ${data.blueBubblesAttempt}`);
  if (data.deliveryStatus) details.push(`Delivery status: ${data.deliveryStatus}`);
  if (data.providerMessageId) details.push(`Message ID: ${data.providerMessageId}`);
  if (data.httpStatus) details.push(`HTTP: ${data.httpStatus}`);
  for (const detail of details) {
    const row = document.createElement("p");
    row.textContent = detail;
    el.blueBubblesDiagnostics.appendChild(row);
  }
}

async function sendBlueBubblesTestMessage() {
  const original = el.sendBlueBubblesTest.innerHTML;
  el.sendBlueBubblesTest.disabled = true;
  el.sendBlueBubblesTest.textContent = "Sending...";
  el.blueBubblesDiagnostics.textContent = "Sending BlueBubbles test message...";
  try {
    const data = await api("/api/admin/bluebubbles/send-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blueBubblesDiagnosticPayload()),
    });
    renderBlueBubblesDiagnostic(data);
  } catch (error) {
    renderBlueBubblesDiagnostic({ ok: false, message: error.message });
  } finally {
    el.sendBlueBubblesTest.disabled = false;
    el.sendBlueBubblesTest.innerHTML = original;
    window.lucide?.createIcons();
  }
}

function renderBlueBubblesReplies(replies = []) {
  el.blueBubblesReplies.innerHTML = "";
  if (!replies.length) {
    el.blueBubblesReplies.textContent = "No BlueBubbles replies received yet.";
    return;
  }
  for (const reply of replies) {
    const row = document.createElement("div");
    row.className = "inbound-reply-row";
    const title = document.createElement("strong");
    title.textContent = `${reply.fromPhone || "Unknown sender"}${reply.businessProfile?.businessName ? ` · ${reply.businessProfile.businessName}` : ""}`;
    const body = document.createElement("p");
    body.textContent = reply.text || "(no text)";
    const meta = document.createElement("small");
    meta.textContent = [
      reply.status,
      reply.purpose,
      reply.createdAt ? new Date(reply.createdAt).toLocaleString() : "",
      reply.chatGuid,
    ].filter(Boolean).join(" · ");
    row.append(title, body, meta);
    el.blueBubblesReplies.appendChild(row);
  }
}

async function loadBlueBubblesReplies() {
  el.blueBubblesReplies.textContent = "Loading replies...";
  const data = await api("/api/admin/bluebubbles/replies?limit=10");
  renderBlueBubblesReplies(data.replies || []);
}

function planPriceDisplay(cents) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(cents || 0) / 100);
}

function updatePlanSignupWindowControls(plan = null) {
  const enabled = Boolean(el.planSignupWindowEnabled.checked);
  const days = Math.max(1, Number(el.planSignupWindowDays.value || 10));
  const restarting = Boolean(el.planRestartSignupWindow.checked);
  el.planSignupWindowDays.disabled = !enabled;
  el.planRestartSignupWindow.disabled = !enabled || !el.planId.value;
  el.planSignupLimit.min = enabled ? "1" : "0";
  if (!enabled) {
    el.planSignupWindowStatus.textContent = "Timed availability is off. The signup-slot limit has no deadline.";
    return;
  }
  if (restarting) {
    el.planSignupWindowStatus.textContent = `A fresh ${days}-day window will begin when this plan is saved, with its signup count reset to zero.`;
    return;
  }
  const endsAt = plan?.signupWindowEndsAt ? new Date(plan.signupWindowEndsAt) : null;
  if (!endsAt || Number.isNaN(endsAt.getTime())) {
    el.planSignupWindowStatus.textContent = `The ${days}-day window will begin when this plan is saved.`;
    return;
  }
  const used = Number(plan.signupSlotsUsed || 0);
  const limit = Number(plan.signupLimit || 0);
  const state = plan.signupWindowStatus === "open" ? "Open" : "Closed";
  el.planSignupWindowStatus.textContent = `${state} · ${used}/${limit} spots used · ${
    plan.signupWindowStatus === "open" ? "ends" : "ended"
  } ${endsAt.toLocaleString()}.`;
}

function resetPlanForm() {
  el.planId.value = "";
  el.planName.value = "";
  el.planSlug.value = "";
  el.planMonthlyPrice.value = "";
  el.planMonthlyCredits.value = "";
  el.planMaxPhoneNumbers.value = "1";
  el.planMaxTransferTargets.value = "1";
  el.planMaxUsers.value = "1";
  el.planSignupLimit.value = "0";
  el.planSignupWindowDays.value = "10";
  el.planSignupWindowEnabled.checked = false;
  el.planRestartSignupWindow.checked = false;
  el.planSupportLevel.value = "standard";
  el.planStripePriceId.value = "";
  el.planSortOrder.value = "0";
  el.planDescription.value = "";
  el.planOutboundQualificationEnabled.checked = false;
  el.planSmartReviewsEnabled.checked = false;
  el.planCallTransfersEnabled.checked = false;
  el.planLeadWebhookEnabled.checked = true;
  el.planMessageInboxEnabled.checked = true;
  el.planAppointmentRemindersEnabled.checked = false;
  el.planPrioritySupport.checked = false;
  el.planAllowCreditTopups.checked = true;
  el.planActive.checked = true;
  el.planMessage.textContent = "";
  updatePlanSignupWindowControls();
}

function fillPlanForm(plan) {
  el.planId.value = plan.id;
  el.planName.value = plan.name || "";
  el.planSlug.value = plan.slug || "";
  el.planMonthlyPrice.value = ((Number(plan.monthlyPriceCents || 0) / 100).toFixed(2));
  el.planMonthlyCredits.value = plan.monthlyCredits || 0;
  el.planMaxPhoneNumbers.value = plan.maxPhoneNumbers || 1;
  el.planMaxTransferTargets.value = plan.maxTransferTargets ?? 1;
  el.planMaxUsers.value = plan.maxUsers || 1;
  el.planSignupLimit.value = plan.signupLimit || 0;
  el.planSignupWindowDays.value = plan.signupWindowDays || 10;
  el.planSignupWindowEnabled.checked = Boolean(plan.signupWindowEnabled);
  el.planRestartSignupWindow.checked = false;
  el.planSupportLevel.value = plan.supportLevel || "standard";
  el.planStripePriceId.value = plan.stripePriceId || "";
  el.planSortOrder.value = plan.sortOrder || 0;
  el.planDescription.value = plan.description || "";
  el.planOutboundQualificationEnabled.checked = Boolean(plan.outboundQualificationEnabled);
  el.planSmartReviewsEnabled.checked = Boolean(plan.smartReviewsEnabled);
  el.planCallTransfersEnabled.checked = Boolean(plan.callTransfersEnabled);
  el.planLeadWebhookEnabled.checked = plan.leadWebhookEnabled !== false;
  el.planMessageInboxEnabled.checked = plan.messageInboxEnabled !== false;
  el.planAppointmentRemindersEnabled.checked = Boolean(plan.appointmentRemindersEnabled);
  el.planPrioritySupport.checked = Boolean(plan.prioritySupport);
  el.planAllowCreditTopups.checked = plan.allowCreditTopups !== false;
  el.planActive.checked = Boolean(plan.active);
  el.planMessage.textContent = `Editing ${plan.name}`;
  updatePlanSignupWindowControls(plan);
}

function planPayload() {
  return {
    name: el.planName.value,
    slug: el.planSlug.value,
    description: el.planDescription.value,
    monthlyPriceDollars: el.planMonthlyPrice.value,
    monthlyCredits: Number(el.planMonthlyCredits.value || 0),
    maxPhoneNumbers: Number(el.planMaxPhoneNumbers.value || 1),
    maxTransferTargets: Number(el.planMaxTransferTargets.value || 0),
    maxUsers: Number(el.planMaxUsers.value || 1),
    signupLimit: Number(el.planSignupLimit.value || 0),
    signupWindowDays: Number(el.planSignupWindowDays.value || 10),
    signupWindowEnabled: el.planSignupWindowEnabled.checked,
    restartSignupWindow: el.planRestartSignupWindow.checked,
    supportLevel: el.planSupportLevel.value,
    outboundQualificationEnabled: el.planOutboundQualificationEnabled.checked,
    smartReviewsEnabled: el.planSmartReviewsEnabled.checked,
    callTransfersEnabled: el.planCallTransfersEnabled.checked,
    leadWebhookEnabled: el.planLeadWebhookEnabled.checked,
    messageInboxEnabled: el.planMessageInboxEnabled.checked,
    appointmentRemindersEnabled: el.planAppointmentRemindersEnabled.checked,
    prioritySupport: el.planPrioritySupport.checked,
    allowCreditTopups: el.planAllowCreditTopups.checked,
    stripePriceId: el.planStripePriceId.value,
    sortOrder: Number(el.planSortOrder.value || 0),
    active: el.planActive.checked,
  };
}

function planMetric(label, value) {
  const item = document.createElement("div");
  item.className = "plan-metric";
  const title = document.createElement("span");
  title.textContent = label;
  const detail = document.createElement("strong");
  detail.textContent = value;
  item.append(title, detail);
  return item;
}

function planSignupWindowMetric(plan) {
  if (!plan.signupWindowEnabled) return "No deadline";
  const end = plan.signupWindowEndsAt ? new Date(plan.signupWindowEndsAt) : null;
  if (!end || Number.isNaN(end.getTime())) return "Not started";
  return `${plan.signupWindowStatus === "open" ? "Until" : "Ended"} ${end.toLocaleDateString()}`;
}

function planFeatureLabels(plan) {
  return [
    plan.outboundQualificationEnabled ? "Outbound agent" : null,
    plan.smartReviewsEnabled ? "Smart reviews" : null,
    plan.callTransfersEnabled ? "Call transfers" : null,
    plan.leadWebhookEnabled !== false ? "Lead webhook" : null,
    plan.messageInboxEnabled !== false ? "Message inbox" : null,
    plan.appointmentRemindersEnabled ? "Reminders" : null,
    plan.allowCreditTopups !== false ? "Top-ups" : "No top-ups",
    plan.prioritySupport ? "Priority support" : null,
  ].filter(Boolean);
}

function renderPlans(plans = []) {
  subscriptionPlans = plans;
  renderAccountPlanOptions();
  el.planList.innerHTML = "";
  for (const plan of plans) {
    const row = document.createElement("div");
    row.className = `plan-card ${plan.active ? "active" : "inactive"}`;
    const body = document.createElement("div");
    body.className = "plan-card-body";
    const heading = document.createElement("div");
    heading.className = "plan-card-heading";
    const title = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = plan.name || "Untitled plan";
    const slug = document.createElement("span");
    slug.textContent = plan.slug || "no slug";
    title.append(name, slug);
    const status = document.createElement("span");
    status.className = `status-pill ${plan.active && !plan.signupUnavailable ? "active" : "warning"}`;
    status.textContent = plan.active
      ? plan.signupUnavailable
        ? "Closed"
        : plan.signupWindowEnabled
          ? "Limited"
          : "Active"
      : "Inactive";
    heading.append(title, status);
    const price = document.createElement("div");
    price.className = "plan-price";
    price.textContent = `${planPriceDisplay(plan.monthlyPriceCents)}/mo`;
    const description = document.createElement("p");
    description.className = "plan-description";
    description.textContent = plan.description || "No description added.";
    const metrics = document.createElement("div");
    metrics.className = "plan-metrics";
    metrics.append(
      planMetric("Monthly credits", `${plan.monthlyCredits || 0}`),
      planMetric("Stripe price", plan.stripePriceId ? "Linked" : "Dynamic"),
      planMetric("Phone numbers", `${plan.maxPhoneNumbers || 1}`),
      planMetric("Transfers", `${plan.maxTransferTargets ?? 0}`),
      planMetric("Users", `${plan.maxUsers || 1}`),
      planMetric(
        "Signup slots",
        plan.signupLimit ? `${plan.signupSlotsUsed ?? 0}/${plan.signupLimit}` : "Unlimited",
      ),
      planMetric("Signup window", planSignupWindowMetric(plan)),
      planMetric("Support", plan.supportLevel || "standard"),
      planMetric("Businesses", `${plan.businessCount ?? 0}`),
      planMetric("Sort order", `${plan.sortOrder ?? 0}`),
    );
    const features = document.createElement("div");
    features.className = "plan-feature-list";
    for (const label of planFeatureLabels(plan)) {
      const pill = document.createElement("span");
      pill.className = "status-pill";
      pill.textContent = label;
      features.appendChild(pill);
    }
    body.append(heading, price, description, metrics, features);
    const actions = document.createElement("div");
    actions.className = "plan-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.innerHTML = `<i data-lucide="pencil"></i> Edit`;
    edit.addEventListener("click", () => fillPlanForm(plan));
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.innerHTML = plan.active ? `<i data-lucide="pause-circle"></i> Deactivate` : `<i data-lucide="play-circle"></i> Activate`;
    toggle.addEventListener("click", async () => {
      await api(`/api/admin/subscription-plans/${plan.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...plan, active: !plan.active }),
      });
      await loadPlans();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "danger-button";
    remove.innerHTML = `<i data-lucide="trash-2"></i> Delete`;
    remove.addEventListener("click", async () => {
      await api(`/api/admin/subscription-plans/${plan.id}`, { method: "DELETE" });
      await loadPlans();
      resetPlanForm();
    });
    actions.append(edit, toggle, remove);
    row.append(body, actions);
    el.planList.appendChild(row);
  }
  if (!plans.length) el.planList.textContent = "No subscription plans yet.";
  window.lucide?.createIcons();
}

function renderAccountPlanOptions() {
  if (!el.accountSubscriptionPlan) return;
  const previous = el.accountSubscriptionPlan.value;
  el.accountSubscriptionPlan.innerHTML = "";
  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = "No app plan";
  el.accountSubscriptionPlan.appendChild(empty);
  for (const plan of subscriptionPlans.filter((item) => item.active)) {
    const option = document.createElement("option");
    option.value = String(plan.id);
    option.textContent = `${plan.name} · ${planPriceDisplay(plan.monthlyPriceCents)}/mo`;
    el.accountSubscriptionPlan.appendChild(option);
  }
  el.accountSubscriptionPlan.value = Array.from(el.accountSubscriptionPlan.options).some((option) => option.value === previous)
    ? previous
    : "";
}

async function loadPlans() {
  const data = await api("/api/admin/subscription-plans");
  renderPlans(data.plans || []);
  return data;
}

async function installDefaultPlans() {
  if (
    !window.confirm(
      "Install or update Pay as you go, Starter, Professional, and Growth plans? Existing Stripe price IDs will be preserved.",
    )
  ) {
    return;
  }
  el.planMessage.className = "form-message";
  el.planMessage.textContent = "Installing RingPort plans";
  el.installDefaultPlansButton.disabled = true;
  try {
    const data = await api("/api/admin/subscription-plans/defaults", { method: "POST" });
    renderPlans(data.plans || []);
    resetPlanForm();
    el.planMessage.className = "form-message success";
    el.planMessage.textContent = data.note || "RingPort plans installed";
  } catch (error) {
    el.planMessage.className = "form-message error";
    el.planMessage.textContent = error.message;
  } finally {
    el.installDefaultPlansButton.disabled = false;
  }
}

function adminMiniRow(parts) {
  const row = document.createElement("div");
  row.className = "mini-row";
  row.textContent = parts.filter(Boolean).map((part) => hideProviderBrandText(part)).join(" · ");
  return row;
}

function healthCheckDetail(check) {
  return [
    check?.status,
    check?.detail,
    check?.latencyMs !== undefined ? `${check.latencyMs}ms` : null,
    check?.missing?.length ? `missing ${check.missing.join(", ")}` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

function hideProviderBrandText(value) {
  if (value === null || value === undefined) return value;
  return String(value)
    .replace(/models\/gemini[^\s",}]*/gi, "live voice engine")
    .replace(/Gemini\s+Live/gi, "live voice")
    .replace(/\bgemini\b/gi, "AI provider")
    .replace(/Gemini/gi, "AI provider");
}

function hideProviderBrandKey(key) {
  return String(key || "")
    .replace(/Gemini/g, "LiveAgent")
    .replace(/gemini/g, "liveAgent");
}

function hideProviderBrandPayload(value) {
  if (Array.isArray(value)) return value.map((item) => hideProviderBrandPayload(item));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [
        hideProviderBrandKey(key),
        hideProviderBrandPayload(nested),
      ]),
    );
  }
  return typeof value === "string" ? hideProviderBrandText(value) : value;
}

function displayEventType(eventType) {
  return String(eventType || "").replace(/gemini/gi, "live_agent");
}

function displayHealthFlag(flag) {
  return hideProviderBrandKey(flag);
}

function renderAdminHealth(data) {
  el.adminHealthList.innerHTML = "";
  const checks = data.checks || {};
  const readiness = checks.sellableMvp || data.sellableMvp;
  const rows = [
    [
      "Sellable MVP",
      readiness
        ? `${readiness.status} · blockers ${readiness.blockers?.length || 0} · warnings ${readiness.warnings?.length || 0}`
        : "",
    ],
    ["Database", healthCheckDetail(checks.database) || data.db],
    ["AI provider", healthCheckDetail(checks.gemini) || (data.geminiConfigured ? "configured" : "missing")],
    ["Telnyx", healthCheckDetail(checks.telnyx) || (data.telnyxConfigured ? "configured" : "missing")],
    ["Public URL", healthCheckDetail(checks.publicUrl) || data.publicBaseUrl || "missing"],
    ["Telnyx webhook", healthCheckDetail(checks.webhooks?.telnyx)],
    ["BlueBubbles replies", healthCheckDetail(checks.webhooks?.bluebubbles)],
    ["Lead webhook", healthCheckDetail(checks.webhooks?.lead)],
    ["BlueBubbles", healthCheckDetail(checks.messaging?.bluebubbles)],
    ["Sent.dm", healthCheckDetail(checks.messaging?.sentdm)],
    ["Stripe", healthCheckDetail(checks.billing?.stripe)],
    [
      "Recent call issues",
      checks.callIssues
        ? `${checks.callIssues.status} · flagged ${checks.callIssues.counts?.flagged || 0}/${checks.callIssues.counts?.total || 0}`
        : "",
    ],
    [
      "Business profiles",
      checks.businessProfiles
        ? Object.entries(checks.businessProfiles)
            .map(([status, count]) => `${status}: ${count}`)
            .join(", ")
        : "",
    ],
  ];
  for (const [label, value] of rows) {
    if (!value) continue;
    const row = document.createElement("div");
    row.className = "data-row compact-row";
    row.append(adminMiniRow([label, value]));
    el.adminHealthList.appendChild(row);
  }
  for (const item of readiness?.items || []) {
    const row = document.createElement("div");
    row.className = "data-row compact-row";
    row.append(adminMiniRow(["Readiness", item.ok ? "ok" : item.required ? "blocked" : "warning", item.label, item.detail]));
    el.adminHealthList.appendChild(row);
  }
  if (!el.adminHealthList.childElementCount) el.adminHealthList.textContent = "No health data returned.";
}

async function loadAdminHealth() {
  el.adminHealthList.textContent = "Checking health...";
  const data = await api("/api/admin/health");
  renderAdminHealth(data);
}

function setSystemTab(tabName) {
  for (const tab of el.systemTabs) {
    const selected = tab.dataset.systemTab === tabName;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  }
  for (const panel of el.systemPanels) {
    panel.classList.toggle("active", panel.dataset.systemPanel === tabName);
  }
  el.systemForm.hidden = tabName === "plans";
}

async function loadOnboarding() {
  const query = new URLSearchParams();
  if (onboardingRange !== "all") {
    query.set("range", onboardingRange);
    if (onboardingRange === "custom") {
      if (el.onboardingFrom.value) query.set("from", el.onboardingFrom.value);
      if (el.onboardingTo.value) query.set("to", el.onboardingTo.value);
    }
  }
  const queryString = query.toString();
  const [settingsData, sessionData] = await Promise.all([
    api("/api/admin/settings"),
    api(`/api/admin/onboarding${queryString ? `?${queryString}` : ""}`),
  ]);
  const settings = settingsData.settings;
  for (const key of [
    "onboardingLookupUrl",
    "onboardingVoiceName",
    "onboardingInstructions",
  ]) {
    el[key].value = settings[key] ?? "";
  }
  el.onboardingRecordCalls.checked = Boolean(settings.onboardingRecordCalls);
  el.onboardingTranscription.checked = Boolean(settings.onboardingTranscription);
  el.onboardingFunnel.innerHTML = "";
  for (const [label, value] of Object.entries(sessionData.funnel || {})) {
    const card = document.createElement("div");
    card.innerHTML = "<span></span><strong></strong>";
    card.querySelector("span").textContent = label.charAt(0).toUpperCase() + label.slice(1);
    card.querySelector("strong").textContent = String(value);
    el.onboardingFunnel.appendChild(card);
  }
  el.onboardingList.innerHTML = "";
  for (const session of sessionData.sessions) {
    const item = document.createElement("details");
    item.className = `call-log ${session.lastError ? "has-error" : ""}`;
    const summary = document.createElement("summary");
    const main = document.createElement("span");
    main.textContent = `${session.callerPhone} · ${session.campaignLabel || "Unlabeled"}`;
    const meta = document.createElement("span");
    meta.textContent = `${session.status} · ${session.businessProfile?.businessName || session.businessName || "Business not identified"} · ${new Date(session.createdAt).toLocaleString()}`;
    summary.append(main, meta);
    const body = document.createElement("div");
    body.className = "onboarding-call-detail";
    const fields = [
      ["Website", session.businessProfile?.website || session.website],
      ["Email", session.email],
      ["Delivery preference", session.deliveryPreference],
      ["Text consent", session.textConsentAt ? `${new Date(session.textConsentAt).toLocaleString()} (${session.textConsentSource || "recorded"})` : null],
      ["Text opted out", session.textOptedOutAt ? new Date(session.textOptedOutAt).toLocaleString() : null],
      ["Build queued", session.buildQueuedAt ? new Date(session.buildQueuedAt).toLocaleString() : null],
      ["Build completed", session.buildCompletedAt ? new Date(session.buildCompletedAt).toLocaleString() : null],
      ["Build attempts", session.buildAttempts ? String(session.buildAttempts) : null],
      ["Message provider", session.messageProvider],
      ["Setup link sent", session.claimLinkSentAt ? new Date(session.claimLinkSentAt).toLocaleString() : null],
      ["Text delivered", session.claimLinkTextSentAt ? new Date(session.claimLinkTextSentAt).toLocaleString() : null],
      ["Email delivered", session.claimLinkEmailSentAt ? new Date(session.claimLinkEmailSentAt).toLocaleString() : null],
      ["Link clicks", session.claimLinkClickCount ? `${session.claimLinkClickCount} · first ${new Date(session.claimLinkFirstClickedAt).toLocaleString()}` : null],
      ["Claimed", session.claimedAt ? new Date(session.claimedAt).toLocaleString() : null],
      ["Recording", session.voiceCall.recordingUrl],
      ["Error", session.lastError],
    ];
    for (const [label, value] of fields) {
      if (!value) continue;
      const row = document.createElement("p");
      row.innerHTML = "<strong></strong><span></span>";
      row.querySelector("strong").textContent = label;
      row.querySelector("span").textContent = hideProviderBrandText(value);
      body.appendChild(row);
    }
    if (session.transcript) {
      const transcript = document.createElement("pre");
      transcript.textContent = session.transcript;
      body.appendChild(transcript);
    }
    const events = Array.isArray(session.voiceCall?.events) ? session.voiceCall.events : [];
    const linkClicks = Array.isArray(session.linkClicks)
      ? session.linkClicks.map((click) => ({ eventType: `link.clicked.${click.channel}`, createdAt: click.createdAt, detail: {} }))
      : [];
    const history = [...events, ...linkClicks].sort((left, right) => new Date(left.createdAt) - new Date(right.createdAt));
    if (history.length) {
      const timeline = document.createElement("div");
      timeline.className = "onboarding-event-timeline";
      const heading = document.createElement("h4");
      heading.textContent = "Funnel history";
      timeline.appendChild(heading);
      for (const event of history) {
        const row = document.createElement("p");
        const detail = event.detail && typeof event.detail === "object" ? event.detail : {};
        row.textContent = `${new Date(event.createdAt).toLocaleString()} · ${event.eventType}${detail.message ? ` · ${detail.message}` : ""}`;
        timeline.appendChild(row);
      }
      body.appendChild(timeline);
    }
    item.append(summary, body);
    el.onboardingList.appendChild(item);
  }
  if (!sessionData.sessions.length) el.onboardingList.textContent = "No phone onboarding calls yet.";
}

function setAccountTab(tabName) {
  for (const tab of el.accountTabs) tab.classList.toggle("active", tab.dataset.accountTab === tabName);
  for (const panel of el.accountPanels) panel.classList.toggle("active", panel.dataset.accountPanel === tabName);
  if (tabName === "traffic") loadTraffic().catch((error) => (el.trafficRegistrations.textContent = error.message));
}

function shortUrlLabel(url = "") {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname}${parsed.pathname}${parsed.search}`;
  } catch {
    return url || "Direct";
  }
}

function renderTrafficMiniList(container, rows, emptyText) {
  container.innerHTML = "";
  if (!rows?.length) {
    container.textContent = emptyText;
    return;
  }
  for (const row of rows) {
    const item = document.createElement("div");
    item.className = "traffic-mini-row";
    item.innerHTML = "<strong></strong><span></span>";
    item.querySelector("strong").textContent = row.date || row.platform || "Unknown";
    item.querySelector("span").textContent = String(row.count || 0);
    container.appendChild(item);
  }
}

function trafficParamsText(params = {}) {
  const entries = Object.entries(params || {});
  if (!entries.length) return "No URL variables captured";
  return entries.map(([key, value]) => `${key}=${Array.isArray(value) ? value.join(",") : value}`).join(" · ");
}

function renderTraffic(data) {
  const totals = data.totals || {};
  el.trafficSummary.innerHTML = "";
  for (const [label, value] of [
    ["Registrations", totals.registrations || 0],
    ["Page visits", totals.pageVisits || 0],
    ["Agents built", totals.agentsBuilt || 0],
    ["Trials", totals.trialsStarted || 0],
  ]) {
    const card = document.createElement("div");
    card.className = "traffic-stat-card";
    card.innerHTML = "<span></span><strong></strong>";
    card.querySelector("span").textContent = label;
    card.querySelector("strong").textContent = String(value);
    el.trafficSummary.appendChild(card);
  }
  el.trafficExperiment.innerHTML = "";
  for (const [variant, label] of [["wizard", "New wizard"], ["control", "Current form"]]) {
    const metrics = data.fastAgentExperiment?.[variant] || {};
    const card = document.createElement("div");
    card.className = "traffic-stat-card";
    card.innerHTML = "<span></span><strong></strong><small></small>";
    card.querySelector("span").textContent = label;
    card.querySelector("strong").textContent = `${Number(metrics.conversionRate || 0)}%`;
    card.querySelector("small").textContent = [
      `${metrics.exposed || 0} exposed`,
      `${metrics.businessConfirmed || 0} business confirmed`,
      `${metrics.websiteStepViewed || 0} website step`,
      `${metrics.websiteCompleted || 0} website completed`,
      `${metrics.buildStarted || 0} build started`,
      `${metrics.agentBuilt || 0} built`,
      `${metrics.buildFailed || 0} failed`,
    ].join(" · ");
    el.trafficExperiment.appendChild(card);
  }
  renderTrafficMiniList(el.trafficByDate, data.byDate || [], "No registrations in this range.");
  renderTrafficMiniList(el.trafficByPlatform, data.byPlatform || [], "No lead sources in this range.");
  el.trafficRegistrations.innerHTML = "";
  const rows = data.registrations || [];
  if (!rows.length) {
    el.trafficRegistrations.textContent = "No registrations in this range.";
    return;
  }
  for (const event of rows) {
    const row = document.createElement("details");
    row.className = "traffic-event-row";
    const summary = document.createElement("summary");
    const title = document.createElement("strong");
    title.textContent = event.business?.businessName || event.customData?.content_name || "Unknown business";
    const meta = document.createElement("span");
    meta.textContent = `${event.platform || "direct"} · ${new Date(event.createdAt).toLocaleString()}`;
    summary.append(title, meta);
    const body = document.createElement("div");
    body.className = "traffic-event-detail";
    const fields = [
      ["Event", event.eventKey],
      ["Website", event.business?.website || event.customData?.website],
      ["Landing URL", shortUrlLabel(event.sourceUrl)],
      ["Referrer", shortUrlLabel(event.referrer)],
      ["Tracking tags", trafficParamsText(event.trackingTags)],
      ["All URL variables", trafficParamsText(event.queryParams)],
    ];
    for (const [label, value] of fields) {
      const line = document.createElement("p");
      line.innerHTML = "<b></b><span></span>";
      line.querySelector("b").textContent = label;
      line.querySelector("span").textContent = value || "Not captured";
      body.appendChild(line);
    }
    row.append(summary, body);
    el.trafficRegistrations.appendChild(row);
  }
}

async function loadTraffic() {
  const query = new URLSearchParams({ range: trafficRange });
  if (trafficRange === "custom") {
    if (el.trafficFrom.value) query.set("from", el.trafficFrom.value);
    if (el.trafficTo.value) query.set("to", el.trafficTo.value);
  }
  const data = await api(`/api/admin/traffic?${query}`);
  renderTraffic(data);
}

function businessProfileQueryString() {
  const query = new URLSearchParams();
  const search = String(el.businessProfileSearch?.value || "").trim();
  if (search) query.set("q", search);
  if (businessProfileRange && businessProfileRange !== "all") {
    query.set("range", businessProfileRange);
    if (businessProfileRange === "custom") {
      if (el.businessProfileFrom.value) query.set("from", el.businessProfileFrom.value);
      if (el.businessProfileTo.value) query.set("to", el.businessProfileTo.value);
    }
  }
  const queryString = query.toString();
  return queryString ? `?${queryString}` : "";
}

function setBusinessProfilesMessage(message = "", className = "form-message") {
  if (!el.businessProfilesMessage) return;
  el.businessProfilesMessage.className = className;
  el.businessProfilesMessage.textContent = message;
}

function localDateInputValue(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

function stripeSubscriptionBlocksComplimentaryAccess(business) {
  if (!business.stripeSubscriptionId) return false;
  return !["canceled", "cancelled", "incomplete_expired"].includes(String(business.stripeSubscriptionStatus || "").toLowerCase());
}

async function addTrialCredits(business) {
  const rawAmount = window.prompt(`How many trial credits should be added to ${business.businessName}?`, "100");
  if (rawAmount === null) return;
  const amount = Math.round(Number(rawAmount));
  if (!Number.isFinite(amount) || amount <= 0) {
    window.alert("Enter a positive whole number of credits.");
    return;
  }
  const note = window.prompt("Optional admin note", "Manual trial credit grant");
  if (!window.confirm(`Add ${amount} trial credits to ${business.businessName}?`)) return;
  setBusinessProfilesMessage(`Adding ${amount} credits to ${business.businessName}`);
  await api(`/api/admin/businesses/${business.id}/trial-credits`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, note: note || "Manual trial credit grant" }),
  });
  await loadAccounts();
  setBusinessProfilesMessage(`Added ${amount} credits to ${business.businessName}`, "form-message success");
}

async function loadAccounts() {
  const [{ users }, businessData] = await Promise.all([api("/api/admin/users"), api(`/api/admin/businesses${businessProfileQueryString()}`)]);
  businesses = businessData.businesses;
  el.accountList.innerHTML = "";
  for (const user of users) {
    const row = document.createElement("div");
    row.className = "account-row";
    const identity = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = user.businessProfile?.businessName || user.name || "System administrator";
    const email = document.createElement("span");
    email.textContent = `${user.email} · ${user.role}`;
    identity.append(name, email);
    const state = document.createElement("span");
    state.className = `account-state ${user.active ? "active" : "disabled"}`;
    state.textContent = user.active ? "Active" : "Disabled";
    row.append(identity, state);
    if (user.role !== "admin") {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = user.active ? "Disable" : "Enable";
      button.addEventListener("click", async () => {
        await api(`/api/admin/users/${user.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ active: !user.active }),
        });
        await loadAccounts();
      });
      row.appendChild(button);
    }
    el.accountList.appendChild(row);
  }
  el.businessList.innerHTML = "";
  const profileSummary = `${businessData.total ?? businesses.length} business profile${(businessData.total ?? businesses.length) === 1 ? "" : "s"} shown`;
  setBusinessProfilesMessage(profileSummary);
  if (!businesses.length) {
    el.businessList.textContent = "No business profiles match these filters.";
    return;
  }
  for (const business of businesses) {
    const row = document.createElement("div");
    row.className = "business-row";
    if (business.archivedAt) row.classList.add("archived");
    const heading = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = business.businessName;
    const website = document.createElement("span");
    website.textContent = `${business.website || "No website"}${business.archivedAt ? " · archived" : ""}`;
    heading.append(name, website);
    const signup = document.createElement("div");
    signup.innerHTML = `<b>Signup</b><span></span>`;
    signup.querySelector("span").textContent = business.createdAt ? new Date(business.createdAt).toLocaleString() : "Unknown";
    const access = document.createElement("div");
    access.innerHTML = `<b>Login</b><span></span>`;
    access.querySelector("span").textContent = business.users.length
      ? business.users.map((user) => `${user.email}${user.active ? "" : " (disabled)"}`).join(", ")
      : "No account";
    const phone = document.createElement("div");
    phone.innerHTML = `<b>Phone</b><span></span>`;
    phone.querySelector("span").textContent = business.voiceNumbers.map((number) => number.phoneNumber).join(", ") || "Unassigned";
    const lifecycle = document.createElement("div");
    lifecycle.innerHTML = `<b>Status</b><span></span>`;
    const lifecycleLabel =
      business.accountStatus === "trial" && !business.users.length
        ? "Unclaimed trial"
        : business.accountStatus === "trial"
          ? "Trial account"
          : business.accountStatus;
    lifecycle.querySelector("span").textContent = `${business.archivedAt ? "Archived" : lifecycleLabel} · ${business.creditBalance} credits${
      business.accountStatus === "trial" && business.trialEndsAt ? ` · ends ${new Date(business.trialEndsAt).toLocaleDateString()}` : ""
    }`;
    const plan = document.createElement("div");
    plan.className = "business-plan-cell";
    const planLabel = document.createElement("b");
    planLabel.textContent = "Plan";
    const planStatus = document.createElement("span");
    const complimentaryActive = Boolean(
      business.planAccessSource === "complimentary" &&
        business.accountStatus === "paid" &&
        (!business.complimentaryPlanEndsAt || new Date(business.complimentaryPlanEndsAt) > new Date()),
    );
    const complimentaryEnded = business.planAccessSource === "complimentary_expired";
    const complimentaryEndLabel = business.complimentaryPlanEndsAt
      ? ` through ${new Date(business.complimentaryPlanEndsAt).toLocaleDateString()}`
      : " with no expiration";
    planStatus.textContent = complimentaryActive
      ? `${business.subscriptionPlan?.name || "Plan"} · Complimentary${complimentaryEndLabel}`
      : complimentaryEnded
        ? `${business.subscriptionPlan?.name || "Plan"} · Complimentary access ended`
        : business.subscriptionPlan
          ? `${business.subscriptionPlan.name} · ${planPriceDisplay(business.subscriptionPlan.monthlyPriceCents)}/mo · ${business.subscriptionPlan.monthlyCredits} credits`
          : business.stripeSubscriptionStatus
            ? `Subscription · ${business.stripeSubscriptionStatus}`
            : "No subscription";
    const grantControl = document.createElement("details");
    grantControl.className = "complimentary-plan-control";
    const grantSummary = document.createElement("summary");
    grantSummary.textContent = complimentaryActive ? "Manage complimentary access" : "Grant complimentary access";
    const grantPanel = document.createElement("div");
    grantPanel.className = "complimentary-plan-panel";
    const planField = document.createElement("label");
    planField.textContent = "Plan";
    const planSelect = document.createElement("select");
    planSelect.setAttribute("aria-label", `Complimentary plan for ${business.businessName}`);
    const activePlans = subscriptionPlans.filter((item) => item.active);
    for (const item of activePlans) {
      const option = document.createElement("option");
      option.value = String(item.id);
      option.textContent = `${item.name} · ${item.monthlyCredits.toLocaleString()} credits monthly`;
      option.selected = item.id === business.subscriptionPlanId;
      planSelect.appendChild(option);
    }
    if (!business.subscriptionPlanId && activePlans[0]) planSelect.value = String(activePlans[0].id);
    planField.appendChild(planSelect);

    const endField = document.createElement("label");
    endField.textContent = "Ends on";
    const endInput = document.createElement("input");
    endInput.type = "date";
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    endInput.min = localDateInputValue(tomorrow);
    endInput.value = complimentaryActive ? localDateInputValue(business.complimentaryPlanEndsAt) : "";
    const endHint = document.createElement("small");
    endHint.textContent = "Leave empty for no expiration.";
    endField.append(endInput, endHint);

    const creditToggle = document.createElement("label");
    creditToggle.className = "complimentary-credit-toggle";
    const creditInput = document.createElement("input");
    creditInput.type = "checkbox";
    creditInput.checked = complimentaryActive ? business.complimentaryCreditsEnabled !== false : true;
    const creditCopy = document.createElement("span");
    creditCopy.textContent = "Refresh the plan's included credits every month";
    creditToggle.append(creditInput, creditCopy);

    const noteField = document.createElement("label");
    noteField.textContent = "Internal note";
    const noteInput = document.createElement("input");
    noteInput.maxLength = 1000;
    noteInput.placeholder = "Partner, recovery, staff account...";
    noteInput.value = business.complimentaryGrantNote || "";
    noteField.appendChild(noteInput);

    const grantHelp = document.createElement("p");
    grantHelp.className = "complimentary-plan-help";
    const stripeBlocked = stripeSubscriptionBlocksComplimentaryAccess(business);
    grantHelp.textContent = stripeBlocked
      ? "This business has an active Stripe subscription. Cancel it in Stripe before granting complimentary access."
      : "No Stripe checkout or payment record will be created.";
    if (stripeBlocked) grantHelp.classList.add("warning");

    const grantActions = document.createElement("div");
    grantActions.className = "complimentary-plan-actions";
    const savePlan = document.createElement("button");
    savePlan.type = "button";
    savePlan.className = "primary";
    savePlan.textContent = complimentaryActive ? "Update access" : "Grant access";
    savePlan.disabled = stripeBlocked || !activePlans.length;
    savePlan.addEventListener("click", async () => {
      if (!planSelect.value) return;
      savePlan.disabled = true;
      try {
        setBusinessProfilesMessage(`${complimentaryActive ? "Updating" : "Granting"} complimentary access for ${business.businessName}`);
        const endsAt = endInput.value ? new Date(`${endInput.value}T23:59:59`).toISOString() : null;
        await api(`/api/admin/businesses/${business.id}/complimentary-plan`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subscriptionPlanId: Number(planSelect.value),
            endsAt,
            refreshMonthlyCredits: creditInput.checked,
            note: noteInput.value.trim(),
          }),
        });
        await Promise.all([loadAccounts(), loadPlans()]);
        setBusinessProfilesMessage(`Complimentary access is active for ${business.businessName}`, "form-message success");
      } catch (error) {
        savePlan.disabled = stripeBlocked || !activePlans.length;
        setBusinessProfilesMessage(error.message, "form-message error");
      }
    });
    grantActions.appendChild(savePlan);
    if (complimentaryActive) {
      const revokePlan = document.createElement("button");
      revokePlan.type = "button";
      revokePlan.className = "danger-button";
      revokePlan.textContent = "Revoke access";
      revokePlan.addEventListener("click", async () => {
        if (!window.confirm(`Revoke complimentary access for ${business.businessName}? Remaining complimentary credits will expire.`)) return;
        revokePlan.disabled = true;
        try {
          await api(`/api/admin/businesses/${business.id}/complimentary-plan`, { method: "DELETE" });
          await Promise.all([loadAccounts(), loadPlans()]);
          setBusinessProfilesMessage(`Complimentary access was revoked for ${business.businessName}`, "form-message success");
        } catch (error) {
          revokePlan.disabled = false;
          setBusinessProfilesMessage(error.message, "form-message error");
        }
      });
      grantActions.appendChild(revokePlan);
    }
    grantPanel.append(planField, endField, creditToggle, noteField, grantHelp, grantActions);
    grantControl.append(grantSummary, grantPanel);
    plan.append(planLabel, planStatus, grantControl);
    const agent = document.createElement("div");
    agent.innerHTML = `<b>Agent</b><span></span>`;
    agent.querySelector("span").textContent = business.config
      ? `${business.config.agentName} · ${business.config.language} · ${business.config.voiceName}`
      : "Not configured";
    const content = document.createElement("div");
    content.innerHTML = `<b>Content</b><span></span>`;
    content.querySelector("span").textContent = business.config
      ? `${business.config._count.knowledgeEntries} answers · ${business.config._count.priceEntries} prices · ${business.config._count.intakeFields} intake fields`
      : "No configuration";
    const actions = document.createElement("div");
    actions.className = "business-actions";
    const credits = document.createElement("button");
    credits.type = "button";
    credits.textContent = "Add trial credits";
    credits.addEventListener("click", () => addTrialCredits(business).catch((error) => setBusinessProfilesMessage(error.message, "form-message error")));
    const archive = document.createElement("button");
    archive.type = "button";
    archive.textContent = business.archivedAt ? "Restore" : "Archive";
    archive.addEventListener("click", async () => {
      const action = business.archivedAt ? "restore" : "archive";
      if (!window.confirm(`Are you sure you want to ${action} ${business.businessName}?`)) return;
      await api(`/api/admin/businesses/${business.id}/archive`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ archived: !business.archivedAt }),
      });
      await loadAccounts();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "danger-button";
    remove.textContent = "Delete";
    remove.addEventListener("click", async () => {
      if (!window.confirm(`Permanently delete ${business.businessName}? This cannot be undone.`)) return;
      const confirmName = window.prompt(`Type the exact business name to delete:\n${business.businessName}`);
      if (confirmName !== business.businessName) return;
      await api(`/api/admin/businesses/${business.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirmName }),
      });
      await loadAccounts();
    });
    actions.append(credits, archive, remove);
    row.append(heading, signup, access, lifecycle, plan, phone, agent, content, actions);
    el.businessList.appendChild(row);
  }
}

function renderSentDmDiagnostics(data) {
  el.sentDmDiagnostics.innerHTML = "";
  const summary = document.createElement("p");
  summary.className = data.configured ? "form-message success" : "form-message error";
  summary.textContent = data.configured
    ? `Template saved${data.saved?.templateFound ? "" : ", but not found in the first 20 templates"}.`
    : data.message || "Save an approved Sent.dm template ID or name before sending.";
  el.sentDmDiagnostics.appendChild(summary);

  if (data.account) {
    const account = document.createElement("p");
    const configuredChannels = Object.entries(data.account.channels || {})
      .filter(([, value]) => value?.configured)
      .map(([name]) => name)
      .join(", ");
    account.textContent = data.account.ok
      ? `Account ${data.account.type || "unknown"} connected${configuredChannels ? `; channels: ${configuredChannels}` : ""}.`
      : `Account check failed: ${data.account.error?.message || data.account.httpStatus}`;
    el.sentDmDiagnostics.appendChild(account);
  }

  if (data.profiles?.items?.length) {
    const profile = document.createElement("p");
    const saved = data.saved?.profileId;
    const selected = data.profiles.items.find((item) => item.id === saved);
    profile.textContent = selected
      ? `Profile: ${selected.name || selected.id} (${selected.status || "unknown"}).`
      : `Profiles available: ${data.profiles.items.length}.`;
    el.sentDmDiagnostics.appendChild(profile);
  }

  const templates = data.templates?.items || [];
  if (!templates.length) {
    const empty = document.createElement("p");
    empty.textContent = data.templates?.error?.message || "No templates returned.";
    el.sentDmDiagnostics.appendChild(empty);
    return;
  }

  const list = document.createElement("div");
  list.className = "sentdm-template-list";
  for (const template of templates) {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "sentdm-template-row";
    if (template.status !== "APPROVED") row.classList.add("muted-row");
    row.innerHTML = "<strong></strong><span></span>";
    row.querySelector("strong").textContent = `${template.status || "UNKNOWN"} · ${template.name || template.id}`;
    row.querySelector("span").textContent = `${template.id} · ${(template.channels || []).join(", ") || "no channels"} · vars: ${(template.variables || []).join(", ") || "none"}`;
    row.addEventListener("click", () => {
      el.sentDmTemplateId.value = template.id || "";
      el.sentDmTemplateName.value = template.name || "";
      summary.className = template.status === "APPROVED" ? "form-message success" : "form-message error";
      summary.textContent = `${template.status || "UNKNOWN"} template selected. Save settings before sending.`;
    });
    list.appendChild(row);
  }
  el.sentDmDiagnostics.appendChild(list);
  window.lucide?.createIcons();
}

async function loadSentDmDiagnostics() {
  el.sentDmDiagnostics.textContent = "Checking Sent.dm...";
  const data = await api("/api/admin/sentdm/diagnostics");
  renderSentDmDiagnostics(data);
}

function emailDiagnosticPayload() {
  return {
    smtpHost: el.smtpHost.value,
    smtpPort: Number(el.smtpPort.value),
    smtpSecure: el.smtpSecure.checked,
    smtpUsername: el.smtpUsername.value,
    smtpPassword: el.smtpPassword.value,
    smtpFromEmail: el.smtpFromEmail.value,
    smtpFromName: el.smtpFromName.value,
    toEmail: el.emailTestRecipient.value,
  };
}

function renderEmailDiagnostic(data) {
  el.emailDiagnostics.innerHTML = "";
  const summary = document.createElement("p");
  summary.className = data.ok ? "form-message success" : "form-message error";
  summary.textContent = data.message || (data.ok ? "Email diagnostic passed." : "Email diagnostic failed.");
  el.emailDiagnostics.appendChild(summary);
  const details = [];
  if (data.host) details.push(`Server: ${data.host}:${data.port}${data.secure ? " TLS" : ""}`);
  if (data.authenticated !== undefined) details.push(`Auth: ${data.authenticated ? "enabled" : "not used"}`);
  if (data.toEmail) details.push(`Recipient: ${data.toEmail}`);
  if (data.messageId) details.push(`Message ID: ${data.messageId}`);
  if (Array.isArray(data.accepted) && data.accepted.length) details.push(`Accepted: ${data.accepted.join(", ")}`);
  if (Array.isArray(data.rejected) && data.rejected.length) details.push(`Rejected: ${data.rejected.join(", ")}`);
  for (const detail of details) {
    const row = document.createElement("p");
    row.textContent = detail;
    el.emailDiagnostics.appendChild(row);
  }
}

async function runEmailDiagnostic(kind) {
  const isSend = kind === "send";
  const button = isSend ? el.sendTestEmail : el.checkSmtpConnection;
  const otherButton = isSend ? el.checkSmtpConnection : el.sendTestEmail;
  const original = button.innerHTML;
  button.disabled = true;
  otherButton.disabled = true;
  button.textContent = isSend ? "Sending..." : "Testing...";
  el.emailDiagnostics.textContent = isSend ? "Sending test email..." : "Testing SMTP connection...";
  try {
    const data = await api(isSend ? "/api/admin/email/send-test" : "/api/admin/email/test-connection", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emailDiagnosticPayload()),
    });
    renderEmailDiagnostic(data);
  } catch (error) {
    renderEmailDiagnostic({ ok: false, message: error.message });
  } finally {
    button.disabled = false;
    otherButton.disabled = false;
    button.innerHTML = original;
    window.lucide?.createIcons();
  }
}

async function loadCalls() {
  const { calls } = await api("/api/admin/calls");
  el.callLogList.innerHTML = "";
  for (const call of calls) {
    const item = document.createElement("details");
    item.className = `call-log ${call.lastError ? "has-error" : ""}`;
    const summary = document.createElement("summary");
    const main = document.createElement("span");
    main.textContent = `${call.fromNumber || "Unknown"} → ${call.toNumber || "Unknown"}`;
    const meta = document.createElement("span");
    meta.textContent = `${call.status} · ${call.businessProfile?.businessName || "Unassigned"} · ${new Date(call.startedAt).toLocaleString()}`;
    summary.append(main, meta);
    const body = document.createElement("div");
    body.className = "call-log-events";
    if (call.lastError) {
      const error = document.createElement("p");
      error.className = "call-log-error";
      error.textContent = hideProviderBrandText(call.lastError);
      body.appendChild(error);
    }
    const activeFlags = call.healthFlags
      ? Object.entries(call.healthFlags)
          .filter(([, active]) => active)
          .map(([key]) => displayHealthFlag(key))
      : [];
    if (activeFlags.length) {
      const flags = document.createElement("p");
      flags.className = "call-log-error";
      flags.textContent = `Health flags: ${activeFlags.join(", ")}`;
      body.appendChild(flags);
    }
    for (const event of call.events) {
      const row = document.createElement("div");
      const time = document.createElement("time");
      time.textContent = new Date(event.createdAt).toLocaleTimeString();
      const type = document.createElement("strong");
      type.textContent = displayEventType(event.eventType);
      const detail = document.createElement("code");
      detail.textContent = event.detail && Object.keys(event.detail).length
        ? JSON.stringify(hideProviderBrandPayload(event.detail))
        : "";
      row.append(time, type, detail);
      body.appendChild(row);
    }
    item.append(summary, body);
    el.callLogList.appendChild(item);
  }
  if (!calls.length) el.callLogList.textContent = "No Telnyx calls recorded yet.";
  window.lucide?.createIcons();
}

function priceText(number) {
  const cost = number.cost_information || {};
  const currency = cost.currency || "USD";
  return `${currency} ${cost.upfront_cost || "0"} now · ${currency} ${cost.monthly_cost || "?"}/month`;
}

function assignmentSelect(number) {
  const select = document.createElement("select");
  select.setAttribute("aria-label", `Business for ${number.phoneNumber}`);
  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = "Select business";
  select.appendChild(empty);
  for (const business of businesses) {
    const option = document.createElement("option");
    option.value = business.id;
    option.textContent = business.businessName;
    option.selected = number.businessProfileId === business.id;
    select.appendChild(option);
  }
  return select;
}

function releaseNumberButton(number, assignmentText) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "danger-button number-release-button";
  button.textContent = "Release number";
  button.setAttribute("aria-label", `Release number ${number.phoneNumber} from Telnyx`);
  button.disabled = releasingNumbers.has(number.id);
  if (button.disabled) button.textContent = "Releasing…";
  button.addEventListener("click", async () => {
    if (releasingNumbers.has(number.id)) return;
    const confirmation = window.prompt(
      `Release ${number.phoneNumber} (${assignmentText}) from Telnyx?\n\n` +
      `Calls and texts on this number will stop, and Telnyx will stop its monthly number charge. ` +
      `If another phone line forwards here, update that forwarding with its carrier.\n\n` +
      `Type ${number.phoneNumber} to confirm.`,
    );
    if (confirmation === null) return;
    const status = el.numberReleaseStatus;
    status.hidden = false;
    if (confirmation.trim() !== number.phoneNumber) {
      status.className = "form-message error";
      status.textContent = `Enter the exact number (${number.phoneNumber}) to release it.`;
      return;
    }
    releasingNumbers.add(number.id);
    button.disabled = true;
    button.textContent = "Releasing…";
    status.className = "form-message";
    status.textContent = `Releasing ${number.phoneNumber} from Telnyx…`;
    try {
      const result = await api(`/api/admin/telnyx/numbers/${number.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          confirmPhoneNumber: number.phoneNumber,
          providerNumberId: number.providerNumberId,
          updatedAt: number.updatedAt,
        }),
      });
      numberLoadVersion += 1;
      purchasedNumbers = purchasedNumbers.filter((item) => item.id !== number.id || item.providerNumberId !== number.providerNumberId);
      renderPurchasedNumbers();
      el.purchasedNumbersHeading.focus();
      status.className = "form-message success";
      status.textContent = result.alreadyReleased
        ? `${number.phoneNumber} was already released from Telnyx.`
        : `${number.phoneNumber} was released from Telnyx.`;
    } catch (error) {
      status.className = "form-message error";
      status.textContent = error.message;
    } finally {
      releasingNumbers.delete(number.id);
      const currentButton = el.ownedNumbers.querySelector(`[data-release-number-id="${number.id}"]`);
      if (currentButton) {
        currentButton.disabled = false;
        currentButton.textContent = "Release number";
      }
    }
  });
  button.dataset.releaseNumberId = number.id;
  return button;
}

function renderOwnedNumberRow(number) {
  const numberType = number.numberType || "regular";
  const demoAssignmentCount = number.demoAssignments?.length || 0;
  const row = document.createElement("div");
  row.className = "number-row";
  const identity = document.createElement("div");
  const phone = document.createElement("strong");
  phone.textContent = number.phoneNumber;
  const state = document.createElement("span");
  const assignmentText =
    numberType === "demo"
      ? `${demoAssignmentCount} active trials`
      : numberType === "onboarding"
        ? "System onboarding"
        : number.businessProfile?.businessName || "Unassigned";
  state.textContent = `${number.status} · ${numberType} · ${assignmentText}${number.label ? ` · ${number.label}` : ""}`;
  identity.append(phone, state);
  const type = document.createElement("select");
  type.setAttribute("aria-label", `Number type for ${number.phoneNumber}`);
  for (const value of ["regular", "demo", "onboarding"]) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value[0].toUpperCase() + value.slice(1);
    option.selected = numberType === value;
    type.appendChild(option);
  }
  const label = document.createElement("input");
  label.value = number.label || "";
  label.placeholder = type.value === "onboarding" ? "Campaign label" : "Number label";
  label.setAttribute("aria-label", `Label for ${number.phoneNumber}`);
  const saveNumberMetadata = async () => {
    await api(`/api/admin/telnyx/numbers/${number.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ numberType: type.value, label: label.value }),
    });
    await loadNumbers();
  };
  const saveNumber = document.createElement("button");
  saveNumber.type = "button";
  saveNumber.textContent = "Save label";
  saveNumber.addEventListener("click", saveNumberMetadata);
  const numberConfig = document.createElement("div");
  numberConfig.className = "number-config";
  const select = assignmentSelect(number);
  const assign = document.createElement("button");
  assign.type = "button";
  const assignment = document.createElement("div");
  assignment.className = "number-assignment";
  const release = number.provider === "telnyx" && number.providerNumberId ? releaseNumberButton(number, assignmentText) : null;
  const syncAssignmentControls = () => {
    const isRegular = type.value === "regular";
    label.placeholder = type.value === "onboarding" ? "Campaign label" : "Number label";
    assign.textContent = isRegular ? "Assign business" : "Save settings";
    assign.disabled = isRegular ? !businesses.length : false;
    numberConfig.replaceChildren(type, label);
    if (isRegular) numberConfig.append(saveNumber);
    assignment.replaceChildren();
    if (isRegular) {
      assignment.append(select, assign);
    } else {
      assignment.append(assign);
    }
    if (release) assignment.append(release);
  };
  type.addEventListener("change", syncAssignmentControls);
  assign.addEventListener("click", async () => {
    if (type.value !== "regular") {
      await saveNumberMetadata();
      return;
    }
    if (!select.value) return;
    await api(`/api/admin/telnyx/numbers/${number.id}/assign`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ businessProfileId: Number(select.value) }),
    });
    await loadNumbers();
  });
  syncAssignmentControls();
  row.append(identity, numberConfig, assignment);
  return row;
}

async function loadNumbers() {
  const version = ++numberLoadVersion;
  const [businessData, numberData] = await Promise.all([api("/api/admin/businesses"), api("/api/admin/telnyx/numbers")]);
  if (version !== numberLoadVersion) return;
  businesses = businessData.businesses;
  purchasedNumbers = numberData.numbers.filter((number) => number.status !== "deleted");
  renderPurchasedNumbers();
}

function renderPurchasedNumbers() {
  el.ownedNumbers.innerHTML = "";
  if (!purchasedNumbers.length) {
    el.ownedNumbers.textContent = "No purchased numbers found.";
    return;
  }

  const numberGroups = [
    {
      type: "onboarding",
      title: "Onboarding numbers",
      description: "Used by the phone onboarding agent and setup campaigns.",
      empty: "No onboarding numbers yet.",
    },
    {
      type: "regular",
      title: "Business numbers",
      description: "Assigned to individual business accounts.",
      empty: "No business numbers yet.",
    },
    {
      type: "demo",
      title: "Demo numbers",
      description: "Shared demo and trial numbers.",
      empty: "No demo numbers yet.",
    },
  ];

  for (const group of numberGroups) {
    const numbers = purchasedNumbers.filter((number) => (number.numberType || "regular") === group.type);
    const section = document.createElement("section");
    section.className = "number-group";
    const header = document.createElement("div");
    header.className = "number-group-header";
    const heading = document.createElement("div");
    const title = document.createElement("h4");
    title.textContent = group.title;
    const description = document.createElement("p");
    description.textContent = group.description;
    heading.append(title, description);
    const count = document.createElement("span");
    count.className = "number-group-count";
    count.textContent = `${numbers.length} number${numbers.length === 1 ? "" : "s"}`;
    header.append(heading, count);
    const list = document.createElement("div");
    list.className = "number-group-list";
    if (numbers.length) {
      for (const number of numbers) list.appendChild(renderOwnedNumberRow(number));
    } else {
      const empty = document.createElement("p");
      empty.className = "number-group-empty";
      empty.textContent = group.empty;
      list.appendChild(empty);
    }
    section.append(header, list);
    el.ownedNumbers.appendChild(section);
  }
}

function renderSearchResults(numbers) {
  el.numberResults.innerHTML = "";
  for (const number of numbers) {
    const row = document.createElement("div");
    row.className = "number-row search-result";
    const identity = document.createElement("div");
    const phone = document.createElement("strong");
    phone.textContent = number.phone_number;
    const price = document.createElement("span");
    price.textContent = priceText(number);
    identity.append(phone, price);
    const reserve = document.createElement("button");
    reserve.type = "button";
    reserve.textContent = "Reserve 30 min";
    reserve.disabled = number.reservable === false;
    reserve.addEventListener("click", async () => {
      await api("/api/admin/telnyx/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: number.phone_number }),
      });
      reserve.textContent = "Reserved";
      reserve.disabled = true;
    });
    const purchase = document.createElement("button");
    purchase.type = "button";
    purchase.className = "primary";
    purchase.textContent = "Purchase";
    purchase.addEventListener("click", async () => {
      const confirmed = window.confirm(`Purchase ${number.phone_number} for ${priceText(number)}?`);
      if (!confirmed) return;
      await api("/api/admin/telnyx/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: number.phone_number, confirmPurchase: true }),
      });
      purchase.textContent = "Order placed";
      purchase.disabled = true;
    });
    row.append(identity, reserve, purchase);
    el.numberResults.appendChild(row);
  }
  if (!numbers.length) el.numberResults.textContent = "No matching reservable numbers found.";
}

async function enterAdmin(user) {
  if (user.role !== "admin") throw new Error("This account is not an administrator");
  el.auth.hidden = true;
  el.app.hidden = false;
  await loadSystem();
  await loadAccounts();
}

el.loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  el.loginError.textContent = "";
  try {
    const { user } = await api("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: el.email.value, password: el.password.value }),
    });
    await enterAdmin(user);
  } catch (error) {
    el.loginError.textContent = error.message;
  }
});

el.researchModelSelect.addEventListener("change", () => {
  syncCustomModelInput(el.researchModelSelect, el.researchModel);
  renderModelRateLimits();
});
el.liveModelSelect.addEventListener("change", () => {
  syncCustomModelInput(el.liveModelSelect, el.liveModel);
  renderModelRateLimits();
});
el.researchModel.addEventListener("input", renderModelRateLimits);
el.liveModel.addEventListener("input", renderModelRateLimits);
el.refreshModelOptions.addEventListener("click", () => {
  loadModelOptions().catch((error) => {
    el.modelOptionsStatus.textContent = error.message;
  });
});

el.addPostbackWebhook.addEventListener("click", () => addPostbackWebhook());

el.systemForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  el.systemStatus.textContent = "Saving";
  try {
    await api("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        researchModel: el.researchModel.value,
        liveModel: el.liveModel.value,
        platformBusinessRules: el.platformBusinessRules.value,
        publicBaseUrl: el.publicBaseUrl.value,
        geminiApiKey: el.geminiApiKey.value,
        placesApiKey: el.placesApiKey.value,
        telnyxApiKey: el.telnyxApiKey.value,
        telnyxPublicKey: el.telnyxPublicKey.value,
        telnyxConnectionId: el.telnyxConnectionId.value,
        googleCalendarClientId: el.googleCalendarClientId.value,
        googleCalendarClientSecret: el.googleCalendarClientSecret.value,
        calendlyClientId: el.calendlyClientId.value,
        calendlyClientSecret: el.calendlyClientSecret.value,
        calendlyWebhookSigningKey: el.calendlyWebhookSigningKey.value,
        trialDays: Number(el.trialDays.value),
        claimLinkDays: Number(el.claimLinkDays.value),
        trialCredits: Number(el.trialCredits.value),
        tokenUsd: Number(el.tokenUsd.value),
        lowBalanceTokens: Number(el.lowBalanceTokens.value),
        voiceMinuteCredits: Number(el.voiceMinuteCredits.value),
        geminiMinuteCredits: Number(el.geminiMinuteCredits.value),
        outboundCallCredits: Number(el.outboundCallCredits.value),
        messageCredits: Number(el.messageCredits.value),
        stripeSecretKey: el.stripeSecretKey.value,
        stripeWebhookSecret: el.stripeWebhookSecret.value,
        stripeCreditPackCredits: Number(el.stripeCreditPackCredits.value),
        annualPrepayDiscountPercent: Number(el.annualPrepayDiscountPercent.value),
        metaMessagingEnabled: el.metaMessagingEnabled.checked,
        metaAppId: el.metaAppId.value,
        metaLoginConfigurationId: el.metaLoginConfigurationId.value,
        metaGraphApiVersion: el.metaGraphApiVersion.value,
        metaAppSecret: el.metaAppSecret.value,
        metaWebhookVerifyToken: el.metaWebhookVerifyToken.value,
        metaPixelId: el.metaPixelId.value,
        metaAccessToken: el.metaAccessToken.value,
        metaTestEventCode: el.metaTestEventCode.value,
        tiktokPixelId: el.tiktokPixelId.value,
        tiktokAccessToken: el.tiktokAccessToken.value,
        redditPixelId: el.redditPixelId.value,
        redditConversionAccessToken: el.redditConversionAccessToken.value,
        redditTestId: el.redditTestId.value,
        openAiAdsPixelId: el.openAiAdsPixelId.value,
        openAiAdsCapiKey: el.openAiAdsCapiKey.value,
        adEventConfig: collectAdEventConfig(),
        postbackWebhooks: collectPostbackWebhooks(),
        recordingRetentionDays: Number(el.recordingRetentionDays.value),
        demoNumberCapacity: Number(el.demoNumberCapacity.value),
        demoCallerLimit: Number(el.demoCallerLimit.value),
        fastAgentBuildsPerIpPerHour: Number(el.fastAgentBuildsPerIpPerHour.value),
        fastAgentWizardPercent: Number(el.fastAgentWizardPercent.value),
        trialPhoneNumberGraceDays: Number(el.trialPhoneNumberGraceDays.value),
        callSilenceWarningSeconds: Number(el.callSilenceWarningSeconds.value),
        callSilenceHangupSeconds: Number(el.callSilenceHangupSeconds.value),
        autoBuyTrialPhoneNumber: el.autoBuyTrialPhoneNumber.checked,
        trialReminderSteps: collectTrialReminderSteps(),
        smtpHost: el.smtpHost.value,
        smtpPort: Number(el.smtpPort.value),
        smtpSecure: el.smtpSecure.checked,
        smtpUsername: el.smtpUsername.value,
        smtpPassword: el.smtpPassword.value,
        smtpFromEmail: el.smtpFromEmail.value,
        smtpFromName: el.smtpFromName.value,
        messagePrimaryProvider: el.messagePrimaryProvider.value,
        messageFailoverProvider: el.messageFailoverProvider.value,
        blueBubblesBaseUrl: el.blueBubblesBaseUrl.value,
        blueBubblesSendPath: el.blueBubblesSendPath.value,
        blueBubblesPassword: el.blueBubblesPassword.value,
        sentDmApiKey: el.sentDmApiKey.value,
        sentDmTemplateId: el.sentDmTemplateId.value,
        sentDmTemplateName: el.sentDmTemplateName.value,
        sentDmProfileId: el.sentDmProfileId.value,
      }),
    });
    for (const input of [
      el.geminiApiKey,
      el.placesApiKey,
      el.telnyxApiKey,
      el.telnyxPublicKey,
      el.telnyxConnectionId,
      el.googleCalendarClientSecret,
      el.calendlyClientSecret,
      el.calendlyWebhookSigningKey,
      el.smtpUsername,
      el.smtpPassword,
      el.stripeSecretKey,
      el.stripeWebhookSecret,
      el.metaAppSecret,
      el.metaWebhookVerifyToken,
      el.metaAccessToken,
      el.tiktokAccessToken,
      el.redditConversionAccessToken,
      el.openAiAdsCapiKey,
      el.blueBubblesPassword,
      el.sentDmApiKey,
    ]) input.value = "";
    await loadSystem();
    el.systemStatus.textContent = "Saved";
  } catch (error) {
    el.systemStatus.textContent = error.message;
  }
});

el.planForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  el.planMessage.className = "form-message";
  el.planMessage.textContent = "Saving";
  try {
    const id = el.planId.value;
    await api(id ? `/api/admin/subscription-plans/${id}` : "/api/admin/subscription-plans", {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(planPayload()),
    });
    await loadPlans();
    resetPlanForm();
    el.planMessage.className = "form-message success";
    el.planMessage.textContent = "Plan saved";
  } catch (error) {
    el.planMessage.className = "form-message error";
    el.planMessage.textContent = error.message;
  }
});

el.resetPlanButton.addEventListener("click", resetPlanForm);
el.installDefaultPlansButton.addEventListener("click", installDefaultPlans);
const refreshPlanSignupWindowControls = () => {
  const plan = subscriptionPlans.find((item) => String(item.id) === String(el.planId.value)) || null;
  updatePlanSignupWindowControls(plan);
};
el.planSignupWindowEnabled.addEventListener("change", refreshPlanSignupWindowControls);
el.planSignupWindowDays.addEventListener("input", refreshPlanSignupWindowControls);
el.planRestartSignupWindow.addEventListener("change", refreshPlanSignupWindowControls);
el.addTrialReminderStep?.addEventListener("click", () => {
  el.trialReminderSteps.querySelector(".empty-state")?.remove();
  const step = createTrialReminderStep(
    {
      key: `trial_step_${Date.now()}`,
      label: "New trial reminder",
      offsetDays: 1,
      enabled: true,
      emailEnabled: true,
      textEnabled: true,
      subject: "A note about your RingPort trial",
      emailBody: "Hi {{owner_name}},\n\nA quick reminder about the RingPort trial for {{business_name}}. You can review the account here: {{billing_url}}",
      textBody: "A quick reminder about the RingPort trial for {{business_name}}: {{billing_url}}",
    },
    el.trialReminderSteps.children.length,
  );
  step.open = true;
  el.trialReminderSteps.appendChild(step);
  window.lucide?.createIcons();
});
el.restoreTrialReminderDefaults?.addEventListener("click", () => {
  renderTrialReminderSteps(trialReminderDefaults);
  el.systemStatus.textContent = "Default reminder chain restored. Save system settings to apply it.";
});
el.trialReminderSteps?.addEventListener("click", (event) => {
  const remove = event.target.closest("[data-remove-trial-reminder]");
  if (!remove) return;
  remove.closest(".trial-reminder-step")?.remove();
  if (!el.trialReminderSteps.querySelector(".trial-reminder-step")) renderTrialReminderSteps([]);
});
el.publicBaseUrl.addEventListener("input", refreshSystemWebhookUrls);
el.blueBubblesPassword.addEventListener("input", refreshBlueBubblesWebhookUrl);
el.copyStripeWebhookUrl.addEventListener("click", () => copyStripeWebhookUrl().catch((error) => (el.systemStatus.textContent = error.message)));
el.copyBlueBubblesWebhookUrl.addEventListener("click", () =>
  copyBlueBubblesWebhookUrl().catch((error) => (el.systemStatus.textContent = error.message)),
);
el.sendBlueBubblesTest.addEventListener("click", sendBlueBubblesTestMessage);
el.refreshBlueBubblesReplies.addEventListener("click", () =>
  loadBlueBubblesReplies().catch((error) => {
    el.blueBubblesReplies.textContent = error.message;
  }),
);
el.checkSmtpConnection.addEventListener("click", () => runEmailDiagnostic("connection"));
el.sendTestEmail.addEventListener("click", () => runEmailDiagnostic("send"));

el.onboardingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  el.onboardingStatus.textContent = "Saving";
  try {
    await api("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        onboardingLookupUrl: el.onboardingLookupUrl.value,
        onboardingVoiceName: el.onboardingVoiceName.value,
        onboardingInstructions: el.onboardingInstructions.value,
        onboardingRecordCalls: el.onboardingRecordCalls.checked,
        onboardingTranscription: el.onboardingTranscription.checked,
      }),
    });
    await loadOnboarding();
    el.onboardingStatus.textContent = "Saved";
  } catch (error) {
    el.onboardingStatus.textContent = error.message;
  }
});

el.createAccountForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const businessName = document.querySelector("#accountBusinessName").value.trim();
  const email = document.querySelector("#accountEmail").value.trim();
  const password = document.querySelector("#accountPassword").value;
  el.accountMessage.className = "form-message";
  if (!businessName || !email || password.length < 10) {
    el.accountMessage.className = "form-message error";
    el.accountMessage.textContent = "Business name, valid login email, and a password of at least 10 characters are required.";
    return;
  }
  el.createAccountButton.disabled = true;
  el.createAccountButton.textContent = "Creating and researching…";
  el.accountMessage.textContent = "Researching the business and creating its login. This can take several seconds.";
  try {
    await api("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        businessName,
        website: document.querySelector("#accountWebsite").value,
        name: document.querySelector("#accountName").value,
        email,
        password,
        subscriptionPlanId: el.accountSubscriptionPlan?.value ? Number(el.accountSubscriptionPlan.value) : null,
      }),
    });
    el.createAccountForm.reset();
    await loadAccounts();
    el.accountMessage.className = "form-message success";
    el.accountMessage.textContent = `Account created for ${email}.`;
  } catch (error) {
    el.accountMessage.className = "form-message error";
    el.accountMessage.textContent = error.message;
  } finally {
    el.createAccountButton.disabled = false;
    el.createAccountButton.innerHTML = '<i data-lucide="user-plus"></i> Create account';
    window.lucide?.createIcons();
  }
});

el.numberSearchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  el.numberError.textContent = "";
  try {
    const query = new URLSearchParams({ country: el.numberCountry.value || "US" });
    if (el.numberAreaCode.value) query.set("areaCode", el.numberAreaCode.value);
    if (el.numberLocality.value) query.set("locality", el.numberLocality.value);
    const data = await api(`/api/admin/telnyx/search?${query}`);
    renderSearchResults(data.numbers);
  } catch (error) {
    el.numberError.textContent = error.message;
  }
});

el.syncNumbers.addEventListener("click", () => loadNumbers().catch((error) => (el.numberError.textContent = error.message)));
el.refreshCalls.addEventListener("click", () => loadCalls());
el.refreshAdminHealth.addEventListener("click", () => loadAdminHealth().catch((error) => (el.adminHealthList.textContent = error.message)));
el.refreshOnboarding.addEventListener("click", () => loadOnboarding().catch((error) => (el.onboardingStatus.textContent = error.message)));
el.checkSentDm.addEventListener("click", () => loadSentDmDiagnostics().catch((error) => (el.sentDmDiagnostics.textContent = error.message)));

for (const button of document.querySelectorAll("[data-onboarding-range]")) {
  button.addEventListener("click", () => {
    onboardingRange = button.dataset.onboardingRange;
    for (const item of document.querySelectorAll("[data-onboarding-range]")) item.classList.toggle("active", item === button);
    loadOnboarding().catch((error) => (el.onboardingStatus.textContent = error.message));
  });
}

el.applyOnboardingRange.addEventListener("click", () => {
  onboardingRange = "custom";
  for (const item of document.querySelectorAll("[data-onboarding-range]")) item.classList.remove("active");
  loadOnboarding().catch((error) => (el.onboardingStatus.textContent = error.message));
});

for (const tab of el.systemTabs) {
  tab.addEventListener("click", () => setSystemTab(tab.dataset.systemTab));
}

for (const tab of el.accountTabs) {
  tab.addEventListener("click", () => setAccountTab(tab.dataset.accountTab));
}

for (const button of document.querySelectorAll("[data-business-range]")) {
  button.addEventListener("click", () => {
    businessProfileRange = button.dataset.businessRange;
    for (const item of document.querySelectorAll("[data-business-range]")) item.classList.toggle("active", item === button);
    loadAccounts().catch((error) => setBusinessProfilesMessage(error.message, "form-message error"));
  });
}

el.businessProfileSearch.addEventListener("input", () => {
  clearTimeout(businessProfileSearchTimer);
  businessProfileSearchTimer = setTimeout(() => {
    loadAccounts().catch((error) => setBusinessProfilesMessage(error.message, "form-message error"));
  }, 250);
});

el.applyBusinessProfileRange.addEventListener("click", () => {
  businessProfileRange = "custom";
  for (const item of document.querySelectorAll("[data-business-range]")) item.classList.remove("active");
  loadAccounts().catch((error) => setBusinessProfilesMessage(error.message, "form-message error"));
});

el.refreshBusinessProfiles.addEventListener("click", () =>
  loadAccounts().catch((error) => setBusinessProfilesMessage(error.message, "form-message error")),
);

for (const button of document.querySelectorAll("[data-traffic-range]")) {
  button.addEventListener("click", () => {
    trafficRange = button.dataset.trafficRange;
    for (const item of document.querySelectorAll("[data-traffic-range]")) item.classList.toggle("active", item === button);
    loadTraffic().catch((error) => (el.trafficRegistrations.textContent = error.message));
  });
}

el.applyTrafficRange.addEventListener("click", () => {
  trafficRange = "custom";
  for (const item of document.querySelectorAll("[data-traffic-range]")) item.classList.remove("active");
  loadTraffic().catch((error) => (el.trafficRegistrations.textContent = error.message));
});

el.refreshTraffic.addEventListener("click", () => loadTraffic().catch((error) => (el.trafficRegistrations.textContent = error.message)));

for (const tab of el.tabs) {
  tab.addEventListener("click", () => {
    for (const item of el.tabs) item.classList.toggle("active", item === tab);
    for (const view of el.views) view.classList.toggle("active", view.dataset.adminView === tab.dataset.adminTab);
    if (tab.dataset.adminTab === "accounts") loadAccounts().catch((error) => (el.accountMessage.textContent = error.message));
    if (tab.dataset.adminTab === "numbers") loadNumbers().catch((error) => (el.numberError.textContent = error.message));
    if (tab.dataset.adminTab === "health") loadAdminHealth().catch((error) => (el.adminHealthList.textContent = error.message));
    if (tab.dataset.adminTab === "onboarding") {
      loadOnboarding().catch((error) => (el.onboardingStatus.textContent = error.message));
    }
    if (tab.dataset.adminTab === "calls") loadCalls();
  });
}

el.logout.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.reload();
});

api("/api/auth/me").then(({ user }) => enterAdmin(user)).catch(() => {});
window.lucide?.createIcons();
