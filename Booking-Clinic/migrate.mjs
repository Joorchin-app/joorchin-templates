import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { createClient } from "@joorchin/client-sdk";

const SRC = {
  appId: process.env.SRC_APP_ID || "6b06efc80a763bfcf5db10c7",
  serverUrl: process.env.SRC_SERVER_URL || "https://api.jooorchin.ir",
  token: process.env.SRC_TOKEN || "",
};

const DST = {
  appId: process.env.DST_APP_ID || "6b1cdf032ad5f2876dd8ab91",
  serverUrl: process.env.DST_SERVER_URL || "https://api.joorchin.ai",
  token: process.env.DST_TOKEN || "",
};

const ARGS = new Set(process.argv.slice(2));
const SKIP_SLOTS = ARGS.has("--no-slots");
const INCLUDE_BOOKINGS = ARGS.has("--with-bookings");
const DRY_RUN = ARGS.has("--dry-run");
const SRC_STUDIO_AUTH = ARGS.has("--src-studio") || process.env.SRC_AUTH === "studio";

const SYSTEM_FIELDS = new Set([
  "_id",
  "id",
  "appId",
  "merchant_id",
  "created_at",
  "updated_at",
  "createdAt",
  "updatedAt",
  "createdBy",
  "updatedBy",
  "__v",
  "data",
]);

const idOf = (r) =>
  r && typeof r === "object" ? String(r._id ?? r.id ?? "") : String(r ?? "");

const extractRows = (res) => {
  if (Array.isArray(res)) return res;
  if (res && typeof res === "object") {
    const inner = res.data && !Array.isArray(res.data) ? res.data : null;
    return (
      res.items ??
      (Array.isArray(res.data) ? res.data : undefined) ??
      res.records ??
      res.results ??
      res.rows ??
      inner?.items ??
      inner?.records ??
      []
    );
  }
  return [];
};

function unwrapRow(row) {
  if (row && typeof row.data === "object" && row.data !== null && !Array.isArray(row.data)) {
    return { ...row, ...row.data };
  }
  return row ?? {};
}

function pickDefined(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null),
  );
}

function stripSystemFields(row) {
  const clean = {};
  for (const [k, v] of Object.entries(unwrapRow(row))) {
    if (SYSTEM_FIELDS.has(k) || v === undefined || v === null) continue;
    clean[k] = v;
  }
  return clean;
}

function httpStatus(err) {
  return Number(err?.status ?? err?.response?.status ?? 0);
}

function isUnavailableError(err) {
  return [403, 404].includes(httpStatus(err));
}

async function ensureOldAppAuth(client, rl) {
  if (SRC.token) return;
  try {
    await client.auth.me();
    return;
  } catch {
    // Not authenticated yet — fall through to phone + OTP
  }
  const phone = (process.env.SRC_PHONE || (await rl.question("[OLD (jooorchin.ir)] Staff/Owner phone: "))).trim();
  if (process.env.SRC_PASSWORD) {
    await client.auth.loginStaffWithPassword(phone, process.env.SRC_PASSWORD.trim());
    return;
  }
  if (SRC_STUDIO_AUTH) {
    await client.platform.auth.registerOrLogin(phone, SRC.appId);
    const code = (await rl.question("[OLD (jooorchin.ir)] Studio OTP code: ")).trim();
    const res = await client.platform.auth.verifyOtp(phone, code);
    if (!res?.token) throw new Error("Studio OTP verification returned no token");
    client.auth.setToken(res.token, false);
    return;
  }
  await client.auth.requestStaffOtp(phone);
  const code = (await rl.question("[OLD (jooorchin.ir)] OTP code: ")).trim();
  await client.auth.loginStaffViaPhoneOtp(phone, code);
}

async function ensureNewAppAuth(client, rl) {
  let token = DST.token.trim();
  if (!token) {
    token = (
      await rl.question("[NEW (joorchin.ai)] Studio Auth token (leave empty for Studio phone/OTP): ")
    ).trim();
  }
  if (token) {
    client.auth.setToken(token, false);
    return;
  }
  const phone = (process.env.DST_PHONE || (await rl.question("[NEW (joorchin.ai)] Studio phone: "))).trim();
  const password = (
    process.env.DST_PASSWORD ||
    (await rl.question("[NEW (joorchin.ai)] Studio password (leave empty for Studio OTP): "))
  ).trim();
  if (password) {
    try {
      const res = await client.platform.auth.loginWithPassword(phone, password);
      if (res?.token) {
        client.auth.setToken(res.token, false);
        return;
      }
    } catch (err) {
      console.warn(
        `[NEW] Studio password login failed (${err?.message || err}); trying Studio OTP...`,
      );
    }
  }
  await client.platform.auth.registerOrLogin(phone, DST.appId);
  const code = (await rl.question("[NEW (joorchin.ai)] Studio OTP code: ")).trim();
  const res = await client.platform.auth.verifyOtp(phone, code);
  if (!res?.token) throw new Error("New app Studio OTP verification returned no token");
  client.auth.setToken(res.token, false);
}

async function listPluginRows(client, pluginId, entity, fallbackAction) {
  try {
    return extractRows(
      await client.backoffice.plugin(pluginId).records(entity).list({ limit: 500 }),
    ).map(unwrapRow);
  } catch (err) {
    if (!isUnavailableError(err)) throw err;
    if (fallbackAction) {
      try {
        return extractRows(
          await client.backoffice.plugin(pluginId).action(fallbackAction, { query: { limit: 500 } }),
        ).map(unwrapRow);
      } catch (fallbackErr) {
        if (!isUnavailableError(fallbackErr)) throw fallbackErr;
      }
    }
    return null;
  }
}

async function createPluginRow(client, pluginId, entity, body, fallbackAction) {
  if (DRY_RUN) return { _id: `dry-${Date.now()}-${Math.random()}`, ...body };
  try {
    const res = await client.backoffice.plugin(pluginId).records(entity).create(body);
    return unwrapRow(res?.data && !Array.isArray(res.data) ? res.data : res);
  } catch (err) {
    if (fallbackAction && [403, 404, 405].includes(httpStatus(err))) {
      const res = await client.backoffice
        .plugin(pluginId)
        .action(fallbackAction, { method: "POST", body });
      return unwrapRow(res?.data && !Array.isArray(res.data) ? res.data : res);
    }
    throw err;
  }
}

async function updatePluginRow(client, pluginId, entity, id, body, fallbackAction) {
  if (DRY_RUN) return { _id: id, ...body };
  try {
    const res = await client.backoffice.plugin(pluginId).records(entity).update(id, body);
    return unwrapRow(res?.data && !Array.isArray(res.data) ? res.data : res);
  } catch (err) {
    if (fallbackAction && [403, 404, 405].includes(httpStatus(err))) {
      const res = await client.backoffice
        .plugin(pluginId)
        .action(`${fallbackAction}/${encodeURIComponent(id)}`, { method: "PUT", body });
      return unwrapRow(res?.data && !Array.isArray(res.data) ? res.data : res);
    }
    throw err;
  }
}

async function listEntityRows(client, entity) {
  try {
    return {
      rows: extractRows(await client.entities[entity].list(undefined, 500)).map(unwrapRow),
      errorStatus: 0,
    };
  } catch (err) {
    const status = httpStatus(err);
    if ([403, 404].includes(status)) {
      return { rows: null, errorStatus: status, errorMessage: err?.message };
    }
    throw err;
  }
}

async function createEntityRow(client, entity, body) {
  if (DRY_RUN) return { _id: `dry-${Date.now()}-${Math.random()}`, ...body };
  return unwrapRow(await client.entities[entity].create(body));
}

// --- Payload mappers ---------------------------------------------------------

function toHeroSlidePayload(row) {
  return pickDefined({
    slideKey: row.slideKey,
    eyebrow: row.eyebrow,
    title: row.title,
    subtitle: row.subtitle,
    image: row.image,
    alt: row.alt,
    fallbackColor: row.fallbackColor,
    ctaLabel: row.ctaLabel,
    ctaTo: row.ctaTo,
    secondaryCtaLabel: row.secondaryCtaLabel,
    secondaryCtaTo: row.secondaryCtaTo,
    sortOrder:
      row.sortOrder !== undefined
        ? Number(row.sortOrder)
        : row.order !== undefined
          ? Number(row.order)
          : undefined,
    order:
      row.order !== undefined
        ? Number(row.order)
        : row.sortOrder !== undefined
          ? Number(row.sortOrder)
          : undefined,
    active: row.active ?? true,
  });
}

function toSiteSettingPayload(row) {
  return pickDefined({
    name: row.name,
    tagline: row.tagline,
    logoUrl: row.logoUrl,
    address: row.address,
    phone: row.phone,
    hours: Array.isArray(row.hours) ? row.hours : undefined,
    facilities: Array.isArray(row.facilities) ? row.facilities : undefined,
  });
}

function toStaffEntityPayload(row) {
  return pickDefined({
    name: row.name,
    title: row.title,
    bio: row.bio,
    color: row.color,
    image: row.image,
    hours: Array.isArray(row.hours) ? row.hours : undefined,
    active: row.active ?? true,
  });
}

function toFaqEntityPayload(row) {
  return pickDefined({
    question: row.question,
    answer: row.answer,
    category: row.category,
    order:
      row.order !== undefined
        ? Number(row.order)
        : row.sortOrder !== undefined
          ? Number(row.sortOrder)
          : undefined,
    active: row.active ?? true,
  });
}

function toBookingSettingPayload(row) {
  return pickDefined({
    businessName: row.businessName,
    leadTimeMinutes: row.leadTimeMinutes !== undefined ? Number(row.leadTimeMinutes) : undefined,
    horizonDays: row.horizonDays !== undefined ? Number(row.horizonDays) : undefined,
    cancellationWindowHours:
      row.cancellationWindowHours !== undefined ? Number(row.cancellationWindowHours) : undefined,
    rescheduleWindowHours:
      row.rescheduleWindowHours !== undefined ? Number(row.rescheduleWindowHours) : undefined,
    noShowFeeAmount: row.noShowFeeAmount !== undefined ? Number(row.noShowFeeAmount) : undefined,
    maxActivePerClient:
      row.maxActivePerClient !== undefined ? Number(row.maxActivePerClient) : undefined,
    slotIntervalMinutes:
      row.slotIntervalMinutes !== undefined ? Number(row.slotIntervalMinutes) : undefined,
    autoConfirm: row.autoConfirm,
    allowGuestBooking: row.allowGuestBooking,
    requirePhone: row.requirePhone,
    reminderOffsetsMinutes: Array.isArray(row.reminderOffsetsMinutes)
      ? row.reminderOffsetsMinutes
      : undefined,
    cancellationPolicyText: row.cancellationPolicyText,
    workingHoursNote: row.workingHoursNote,
    timezone: row.timezone,
    weekStartsOn: row.weekStartsOn !== undefined ? String(row.weekStartsOn) : undefined,
  });
}

function toLocationPayload(row) {
  return pickDefined({
    name: row.name,
    address: row.address,
    description: row.description,
  });
}

function toResourcePayload(row) {
  return pickDefined({
    name: row.name,
    kind: row.kind || "staff",
    capacity: row.capacity !== undefined ? Number(row.capacity) : 1,
    title: row.title,
    bio: row.bio,
    avatar: row.avatar,
    color: row.color,
    email: row.email,
    phoneNumber: row.phoneNumber,
    sortOrder: row.sortOrder !== undefined ? Number(row.sortOrder) : undefined,
    active: row.active ?? true,
  });
}

function toServicePayload(row, resourceMap, locationMap) {
  const mappedResources = Array.isArray(row.resourceIds)
    ? row.resourceIds.map((id) => resourceMap.get(String(id))).filter(Boolean)
    : undefined;
  const savedLocationId = row.savedLocationId
    ? locationMap.get(String(row.savedLocationId))
    : undefined;
  return pickDefined({
    name: row.name,
    group: row.group,
    description: row.description,
    kind: row.kind || "solo",
    durationMinutes: row.durationMinutes !== undefined ? Number(row.durationMinutes) : 30,
    bufferBeforeMinutes:
      row.bufferBeforeMinutes !== undefined ? Number(row.bufferBeforeMinutes) : undefined,
    bufferAfterMinutes:
      row.bufferAfterMinutes !== undefined ? Number(row.bufferAfterMinutes) : undefined,
    capacity: row.capacity !== undefined ? Number(row.capacity) : 1,
    price: row.price !== undefined ? Number(row.price) : 0,
    currency: row.currency || "IRR",
    depositAmount: row.depositAmount !== undefined ? Number(row.depositAmount) : undefined,
    color: row.color,
    image: row.image,
    mode: row.mode,
    location: row.location,
    savedLocationId,
    phoneNumber: row.phoneNumber,
    horizonDays: row.horizonDays !== undefined ? Number(row.horizonDays) : undefined,
    leadTimeMinutes: row.leadTimeMinutes !== undefined ? Number(row.leadTimeMinutes) : undefined,
    cancellationWindowHours:
      row.cancellationWindowHours !== undefined ? Number(row.cancellationWindowHours) : undefined,
    autoConfirm: row.autoConfirm,
    sortOrder: row.sortOrder !== undefined ? Number(row.sortOrder) : undefined,
    active: row.active ?? true,
    resourceIds: mappedResources,
    intakeFields: Array.isArray(row.intakeFields) ? row.intakeFields : undefined,
    package: row.package && typeof row.package === "object" ? row.package : undefined,
  });
}

function toSchedulePayload(row, resource, service) {
  return pickDefined({
    resource,
    service,
    weekday: String(row.weekday),
    startTime: row.startTime,
    endTime: row.endTime,
    slotIntervalMinutes:
      row.slotIntervalMinutes !== undefined ? Number(row.slotIntervalMinutes) : undefined,
    capacityPerSlot: row.capacityPerSlot !== undefined ? Number(row.capacityPerSlot) : undefined,
    effectiveFrom: row.effectiveFrom,
    effectiveUntil: row.effectiveUntil,
    active: row.active ?? true,
  });
}

function toTimeoffPayload(row, resource) {
  return pickDefined({
    startsAt: row.startsAt,
    endsAt: row.endsAt,
    startTime: row.startTime,
    endTime: row.endTime,
    allDay: row.allDay,
    kind: row.kind || "holiday",
    reason: row.reason,
    recurrence: row.recurrence || "none",
    repeatsAnnually: row.repeatsAnnually,
    repeatUntil: row.repeatUntil,
    resource,
  });
}

function toEventPayload(row, resourceMap, locationMap) {
  const resource = row.resource ? resourceMap.get(String(row.resource)) : undefined;
  const savedLocationId = row.savedLocationId
    ? locationMap.get(String(row.savedLocationId))
    : undefined;
  return pickDefined({
    title: row.title,
    description: row.description,
    kind: row.kind || "group",
    mode: row.mode,
    place: row.place,
    savedLocationId,
    resource,
    phoneNumber: row.phoneNumber,
    price: row.price !== undefined ? Number(row.price) : 0,
    currency: row.currency || "IRR",
    capacity: row.capacity !== undefined ? Number(row.capacity) : 20,
    startsAt: row.startsAt,
    endsAt: row.endsAt,
    image: row.image,
    package: row.package && typeof row.package === "object" ? row.package : undefined,
    active: row.active ?? true,
  });
}

function toClientPayload(row) {
  return pickDefined({
    fullName: row.fullName,
    phoneNumber: row.phoneNumber,
    email: row.email,
    gender: row.gender,
    birthDate: row.birthDate,
    notes: row.notes,
    tags: Array.isArray(row.tags) ? row.tags : undefined,
    intake: row.intake && typeof row.intake === "object" ? row.intake : undefined,
    visitCount: row.visitCount !== undefined ? Number(row.visitCount) : undefined,
    noShowCount: row.noShowCount !== undefined ? Number(row.noShowCount) : undefined,
    lastVisitAt: row.lastVisitAt,
    blockedAt: row.blockedAt,
    blockedReason: row.blockedReason,
    marketingConsentAt: row.marketingConsentAt,
  });
}

function toBookingPayload(row, { serviceMap, resourceMap, clientMap, eventMap }) {
  const service = row.service ? serviceMap.get(String(row.service)) : undefined;
  const resource = row.resource ? resourceMap.get(String(row.resource)) : undefined;
  const client = row.client ? clientMap.get(String(row.client)) : undefined;
  const eventId = row.eventId ? eventMap.get(String(row.eventId)) : undefined;
  return pickDefined({
    type: row.type || (eventId ? "event" : "service"),
    service,
    resource,
    client,
    eventId,
    customerName: row.customerName,
    customerPhone: row.customerPhone,
    customerEmail: row.customerEmail,
    startsAt: row.startsAt,
    endsAt: row.endsAt,
    seats: row.seats !== undefined ? Number(row.seats) : 1,
    partySize: row.partySize !== undefined ? Number(row.partySize) : undefined,
    status: row.status || "confirmed",
    paymentStatus: row.paymentStatus,
    price: row.price !== undefined ? Number(row.price) : undefined,
    totalPrice: row.totalPrice !== undefined ? Number(row.totalPrice) : undefined,
    paidAmount: row.paidAmount !== undefined ? Number(row.paidAmount) : undefined,
    depositAmount: row.depositAmount !== undefined ? Number(row.depositAmount) : undefined,
    mode: row.mode,
    location: row.location,
    notes: row.notes,
    staffNotes: row.staffNotes,
    intake: row.intake && typeof row.intake === "object" ? row.intake : undefined,
    source: row.source || "staff",
  });
}

function toCategoryPayload(row) {
  return pickDefined({
    name: row.name,
    slug: row.slug,
    description: row.description,
    image: row.image,
    order: row.order !== undefined ? Number(row.order) : undefined,
  });
}

function toProductPayload(row, serviceMap, categoryMap) {
  const attributes =
    row.attributes && typeof row.attributes === "object" ? { ...row.attributes } : undefined;
  if (attributes?.serviceId) {
    const mappedServiceId = serviceMap.get(String(attributes.serviceId));
    if (mappedServiceId) {
      attributes.serviceId = mappedServiceId;
    } else {
      console.warn(
        `[product] "${row.title}" references unmapped serviceId=${attributes.serviceId}`,
      );
    }
  }
  const categoryId = row.categoryId ? categoryMap.get(String(row.categoryId)) : undefined;
  return pickDefined({
    title: row.title,
    goodsKind: row.goodsKind || "digital",
    slug: row.slug,
    sku: row.sku,
    description: row.description,
    price: row.price !== undefined ? Number(row.price) : 0,
    compareAtPrice: row.compareAtPrice !== undefined ? Number(row.compareAtPrice) : undefined,
    currency: row.currency || "IRT",
    images: Array.isArray(row.images) ? row.images : undefined,
    mediaProvenance: row.mediaProvenance,
    stock: row.stock !== undefined ? Number(row.stock) : 9999,
    order: row.order !== undefined ? Number(row.order) : undefined,
    categoryId,
    attributes,
    variants: Array.isArray(row.variants) ? row.variants : undefined,
    tags: Array.isArray(row.tags) ? row.tags : undefined,
    weight: row.weight !== undefined ? Number(row.weight) : undefined,
    active: row.active ?? true,
  });
}

function toFaqPluginPayload(row) {
  return pickDefined({
    question: row.question,
    answer: row.answer,
    category: row.category,
    tags: Array.isArray(row.tags) ? row.tags : undefined,
    sortOrder:
      row.sortOrder !== undefined
        ? Number(row.sortOrder)
        : row.order !== undefined
          ? Number(row.order)
          : undefined,
    active: row.active ?? true,
  });
}

function toReviewPayload(row, targetMaps) {
  const rawTarget = String(row.targetId || "");
  let targetId = rawTarget;
  for (const map of targetMaps) {
    if (map.has(rawTarget)) {
      targetId = map.get(rawTarget);
      break;
    }
  }
  return pickDefined({
    targetId,
    targetType: row.targetType,
    rating: row.rating !== undefined ? Number(row.rating) : 5,
    title: row.title,
    body: row.body ?? row.comment ?? row.text,
    authorName: row.authorName ?? row.name,
    status: row.status || "approved",
  });
}

async function migrateCustomEntity(src, dst, entityName, { toPayload, isSame, silentIfEmpty = false }) {
  const srcRes = await listEntityRows(src, entityName);
  const dstRes = await listEntityRows(dst, entityName);
  if (!srcRes.rows || !dstRes.rows) {
    const side = !srcRes.rows ? `OLD (${srcRes.errorStatus})` : `NEW (${dstRes.errorStatus})`;
    const hint =
      srcRes.errorStatus === 403 || dstRes.errorStatus === 403
        ? " — 403 means the token lacks entity read permission; use a Studio owner token (or --src-studio for OLD)"
        : "";
    if (!silentIfEmpty || srcRes.errorStatus === 403 || dstRes.errorStatus === 403) {
      console.warn(`[entity:${entityName}] Skipped on ${side}${hint}`);
    }
    return;
  }
  if (silentIfEmpty && srcRes.rows.length === 0) return;

  let created = 0;
  for (const row of srcRes.rows) {
    const payload = toPayload(row);
    const exists = dstRes.rows.some((d) => isSame(d, payload, row));
    if (exists) continue;
    await createEntityRow(dst, entityName, payload);
    created++;
  }
  console.log(
    `Migrated entity ${entityName}: ${created} new (skipped ${srcRes.rows.length - created})`,
  );
}

// --- Migration runner --------------------------------------------------------

async function main() {
  console.log(`=== Booking-Clinic Migration ===`);
  console.log(`Source (OLD):      ${SRC.serverUrl} (app ${SRC.appId})`);
  console.log(`Destination (NEW): ${DST.serverUrl} (app ${DST.appId})`);
  if (DRY_RUN) console.log("Mode:              DRY RUN (no writes will be sent to destination)");

  const rl = readline.createInterface({ input, output });
  const src = createClient(SRC);
  const dst = createClient(DST);

  await ensureOldAppAuth(src, rl);
  await ensureNewAppAuth(dst, rl);
  rl.close();

  // 1. Custom Entities (/data/* models from new.model.json)
  await migrateCustomEntity(src, dst, "hero_slide", {
    toPayload: toHeroSlidePayload,
    isSame: (d, p) =>
      (p.slideKey && d.slideKey === p.slideKey) ||
      (d.title === p.title && (d.image || "") === (p.image || "")),
  });

  await migrateCustomEntity(src, dst, "faq", {
    toPayload: toFaqEntityPayload,
    isSame: (d, p) => d.question === p.question,
  });

  await migrateCustomEntity(src, dst, "staff", {
    toPayload: toStaffEntityPayload,
    isSame: (d, p) => d.name === p.name,
  });

  await migrateCustomEntity(src, dst, "site_setting", {
    toPayload: toSiteSettingPayload,
    isSame: (d, p) => d.name === p.name,
    silentIfEmpty: true,
  });

  // 2. Bookings plugin (/manage/bookings): booking_setting
  {
    const srcSettings = await listPluginRows(src, "bookings", "booking_setting");
    const dstSettings = await listPluginRows(dst, "bookings", "booking_setting");
    if (!srcSettings || !dstSettings) {
      console.warn("[bookings] booking_setting skipped (bookings plugin unavailable)");
    } else if (srcSettings.length > 0) {
      const payload = toBookingSettingPayload(srcSettings[0]);
      if (dstSettings.length > 0) {
        await updatePluginRow(dst, "bookings", "booking_setting", idOf(dstSettings[0]), payload);
        console.log("Updated booking_setting on destination.");
      } else {
        await createPluginRow(dst, "bookings", "booking_setting", payload);
        console.log("Created booking_setting on destination.");
      }
    }
  }

  // 3. Bookings plugin: booking_location
  const locationMap = new Map();
  {
    const srcLocs = await listPluginRows(src, "bookings", "booking_location", "locations");
    const dstLocs = await listPluginRows(dst, "bookings", "booking_location", "locations");
    if (srcLocs && dstLocs) {
      let created = 0;
      for (const loc of srcLocs) {
        const match = dstLocs.find((d) => d.name === loc.name);
        if (match) {
          locationMap.set(idOf(loc), idOf(match));
          continue;
        }
        const saved = await createPluginRow(
          dst,
          "bookings",
          "booking_location",
          toLocationPayload(loc),
          "locations",
        );
        locationMap.set(idOf(loc), idOf(saved));
        created++;
      }
      console.log(`Migrated booking_location: ${created} new (skipped ${srcLocs.length - created})`);
    }
  }

  // 4. Bookings plugin: booking_resource (doctors / staff / rooms)
  const resourceMap = new Map();
  {
    const srcRes = await listPluginRows(src, "bookings", "booking_resource");
    const dstRes = await listPluginRows(dst, "bookings", "booking_resource");
    if (!srcRes || !dstRes) {
      console.warn("[bookings] booking_resource skipped (bookings plugin unavailable)");
    } else {
      let created = 0;
      for (const r of srcRes) {
        const match = dstRes.find((d) => d.name === r.name);
        if (match) {
          resourceMap.set(idOf(r), idOf(match));
          continue;
        }
        const saved = await createPluginRow(dst, "bookings", "booking_resource", toResourcePayload(r));
        resourceMap.set(idOf(r), idOf(saved));
        created++;
      }
      console.log(`Migrated booking_resource: ${created} new (skipped ${srcRes.length - created})`);
    }
  }

  // 5. Bookings plugin: booking_service (remaps resourceIds & savedLocationId)
  const serviceMap = new Map();
  {
    const srcSvc = await listPluginRows(src, "bookings", "booking_service");
    const dstSvc = await listPluginRows(dst, "bookings", "booking_service");
    if (!srcSvc || !dstSvc) {
      console.warn("[bookings] booking_service skipped (bookings plugin unavailable)");
    } else {
      let created = 0;
      for (const s of srcSvc) {
        const match = dstSvc.find((d) => d.name === s.name);
        if (match) {
          serviceMap.set(idOf(s), idOf(match));
          continue;
        }
        const saved = await createPluginRow(
          dst,
          "bookings",
          "booking_service",
          toServicePayload(s, resourceMap, locationMap),
          "services",
        );
        serviceMap.set(idOf(s), idOf(saved));
        created++;
      }
      console.log(`Migrated booking_service: ${created} new (skipped ${srcSvc.length - created})`);
    }
  }

  // 6. Bookings plugin: booking_schedule (remaps resource & service)
  {
    const srcSched = await listPluginRows(src, "bookings", "booking_schedule");
    const dstSched = await listPluginRows(dst, "bookings", "booking_schedule");
    if (srcSched && dstSched) {
      let created = 0;
      let skipped = 0;
      for (const sc of srcSched) {
        const newResource = resourceMap.get(idOf(sc.resource));
        const newService = sc.service ? serviceMap.get(idOf(sc.service)) : undefined;
        if (!newResource || (sc.service && !newService)) {
          console.warn("Skipping booking_schedule (unmapped resource/service):", idOf(sc));
          skipped++;
          continue;
        }
        const exists = dstSched.some(
          (d) =>
            idOf(d.resource) === newResource &&
            idOf(d.service) === String(newService ?? "") &&
            Number(d.weekday) === Number(sc.weekday) &&
            d.startTime === sc.startTime &&
            d.endTime === sc.endTime,
        );
        if (exists) {
          skipped++;
          continue;
        }
        await createPluginRow(
          dst,
          "bookings",
          "booking_schedule",
          toSchedulePayload(sc, newResource, newService),
        );
        created++;
      }
      console.log(`Migrated booking_schedule: ${created} new (skipped ${skipped})`);
    }
  }

  // 7. Bookings plugin: booking_timeoff (remaps optional resource)
  {
    const srcTimeoff = await listPluginRows(src, "bookings", "booking_timeoff");
    const dstTimeoff = await listPluginRows(dst, "bookings", "booking_timeoff");
    if (srcTimeoff && dstTimeoff) {
      let created = 0;
      let skipped = 0;
      for (const t of srcTimeoff) {
        const newResource = t.resource ? resourceMap.get(idOf(t.resource)) : undefined;
        if (t.resource && !newResource) {
          console.warn("Skipping booking_timeoff (unmapped resource):", idOf(t));
          skipped++;
          continue;
        }
        const exists = dstTimeoff.some(
          (d) =>
            d.startsAt === t.startsAt &&
            d.endsAt === t.endsAt &&
            idOf(d.resource) === String(newResource ?? "") &&
            (d.reason || "") === (t.reason || ""),
        );
        if (exists) {
          skipped++;
          continue;
        }
        await createPluginRow(dst, "bookings", "booking_timeoff", toTimeoffPayload(t, newResource));
        created++;
      }
      console.log(`Migrated booking_timeoff: ${created} new (skipped ${skipped})`);
    }
  }

  // 8. Bookings plugin: booking_event
  const eventMap = new Map();
  {
    const srcEvents = await listPluginRows(src, "bookings", "booking_event", "events");
    const dstEvents = await listPluginRows(dst, "bookings", "booking_event", "events");
    if (srcEvents && dstEvents) {
      let created = 0;
      for (const ev of srcEvents) {
        const match = dstEvents.find((d) => d.title === ev.title && d.startsAt === ev.startsAt);
        if (match) {
          eventMap.set(idOf(ev), idOf(match));
          continue;
        }
        const saved = await createPluginRow(
          dst,
          "bookings",
          "booking_event",
          toEventPayload(ev, resourceMap, locationMap),
          "events",
        );
        eventMap.set(idOf(ev), idOf(saved));
        created++;
      }
      console.log(`Migrated booking_event: ${created} new (skipped ${srcEvents.length - created})`);
    }
  }

  // 9. Bookings plugin: booking_client
  const clientMap = new Map();
  {
    const srcClients = await listPluginRows(src, "bookings", "booking_client");
    const dstClients = await listPluginRows(dst, "bookings", "booking_client");
    if (srcClients && dstClients) {
      let created = 0;
      for (const c of srcClients) {
        const match = dstClients.find(
          (d) =>
            (c.phoneNumber && d.phoneNumber === c.phoneNumber) ||
            (!c.phoneNumber && d.fullName === c.fullName && d.email === c.email),
        );
        if (match) {
          clientMap.set(idOf(c), idOf(match));
          continue;
        }
        const saved = await createPluginRow(dst, "bookings", "booking_client", toClientPayload(c));
        clientMap.set(idOf(c), idOf(saved));
        created++;
      }
      console.log(`Migrated booking_client: ${created} new (skipped ${srcClients.length - created})`);
    }
  }

  // 10. Optional: historical/active bookings (pass --with-bookings to enable)
  if (INCLUDE_BOOKINGS) {
    const srcBookings = await listPluginRows(src, "bookings", "booking");
    const dstBookings = await listPluginRows(dst, "bookings", "booking");
    if (srcBookings && dstBookings) {
      let created = 0;
      let skipped = 0;
      for (const b of srcBookings) {
        const mappedService = b.service ? serviceMap.get(String(b.service)) : undefined;
        const exists = dstBookings.some(
          (d) =>
            d.startsAt === b.startsAt &&
            (d.customerPhone || "") === (b.customerPhone || "") &&
            idOf(d.service) === String(mappedService ?? ""),
        );
        if (exists) {
          skipped++;
          continue;
        }
        try {
          await createPluginRow(
            dst,
            "bookings",
            "booking",
            toBookingPayload(b, { serviceMap, resourceMap, clientMap, eventMap }),
          );
          created++;
        } catch (err) {
          console.warn(`Skipped booking ${idOf(b)} (${err?.message || httpStatus(err)})`);
          skipped++;
        }
      }
      console.log(`Migrated booking: ${created} new (skipped ${skipped})`);
    }
  }

  // 11. Ecommerce plugin: category + product (remaps attributes.serviceId)
  const categoryMap = new Map();
  const productMap = new Map();
  {
    const srcCats = await listPluginRows(src, "ecommerce", "category");
    const dstCats = await listPluginRows(dst, "ecommerce", "category");
    if (srcCats && dstCats) {
      let created = 0;
      for (const cat of srcCats) {
        const match = dstCats.find(
          (d) => (cat.slug && d.slug === cat.slug) || d.name === cat.name,
        );
        if (match) {
          categoryMap.set(idOf(cat), idOf(match));
          continue;
        }
        const saved = await createPluginRow(dst, "ecommerce", "category", toCategoryPayload(cat));
        categoryMap.set(idOf(cat), idOf(saved));
        created++;
      }
      console.log(`Migrated category: ${created} new (skipped ${srcCats.length - created})`);
    }

    const srcProducts = await listPluginRows(src, "ecommerce", "product");
    const dstProducts = await listPluginRows(dst, "ecommerce", "product");
    if (!srcProducts || !dstProducts) {
      console.warn("[ecommerce] product skipped (ecommerce plugin unavailable)");
    } else {
      let created = 0;
      for (const p of srcProducts) {
        const match = dstProducts.find(
          (d) => (p.slug && d.slug === p.slug) || d.title === p.title,
        );
        if (match) {
          productMap.set(idOf(p), idOf(match));
          continue;
        }
        const payload = toProductPayload(p, serviceMap, categoryMap);
        const saved = await createPluginRow(dst, "ecommerce", "product", payload);
        productMap.set(idOf(p), idOf(saved));
        created++;
      }
      console.log(`Migrated product: ${created} new (skipped ${srcProducts.length - created})`);
    }
  }

  // 12. FAQ plugin: faq-kb
  {
    const srcFaqs = await listPluginRows(src, "faq-kb", "faq");
    const dstFaqs = await listPluginRows(dst, "faq-kb", "faq");
    if (!srcFaqs || !dstFaqs) {
      console.warn("[faq-kb] faq skipped (faq-kb plugin unavailable)");
    } else {
      let created = 0;
      for (const f of srcFaqs) {
        const exists = dstFaqs.some((d) => d.question === f.question);
        if (exists) continue;
        await createPluginRow(dst, "faq-kb", "faq", toFaqPluginPayload(f));
        created++;
      }
      console.log(`Migrated plugin faq-kb/faq: ${created} new (skipped ${srcFaqs.length - created})`);
    }
  }

  // 13. Reviews plugin: review (remaps targetId across service/resource/product/event)
  {
    const srcReviews = await listPluginRows(src, "reviews", "review");
    const dstReviews = await listPluginRows(dst, "reviews", "review");
    if (!srcReviews || !dstReviews) {
      console.warn("[reviews] review skipped (reviews plugin unavailable)");
    } else {
      let created = 0;
      for (const r of srcReviews) {
        const payload = toReviewPayload(r, [serviceMap, resourceMap, productMap, eventMap]);
        const exists = dstReviews.some(
          (d) =>
            (d.authorName ?? d.name) === payload.authorName &&
            String(d.targetId || "") === String(payload.targetId || "") &&
            (d.body ?? d.comment ?? d.text) === payload.body,
        );
        if (exists) continue;
        await createPluginRow(dst, "reviews", "review", payload);
        created++;
      }
      console.log(`Migrated plugin reviews/review: ${created} new (skipped ${srcReviews.length - created})`);
    }
  }

  // 14. Check any other custom entities from new.model.json if populated on source
  for (const extraEntity of ["service", "client", "time_off", "event", "review"]) {
    await migrateCustomEntity(src, dst, extraEntity, {
      toPayload: stripSystemFields,
      isSame: (d, p) =>
        (p.name && d.name === p.name) ||
        (p.title && d.title === p.title) ||
        (p.phoneNumber && d.phoneNumber === p.phoneNumber),
      silentIfEmpty: true,
    });
  }

  // 15. Generate bookable slots on destination from migrated schedules & timeoff
  if (!SKIP_SLOTS && !DRY_RUN) {
    try {
      const result = await dst.backoffice
        .plugin("bookings")
        .action("slots/generate", { method: "POST", body: {} });
      console.log("Generated booking slots on destination:", JSON.stringify(result));
    } catch (err) {
      console.warn(
        `Slot generation skipped (${httpStatus(err) || err?.message || "unknown error"}) — run it from /panel/services.`,
      );
    }
  }

  console.log("Migration complete.");
}

main().catch((err) => {
  const cfg = err?.cause?.config;
  if (cfg) {
    console.error(
      `Failed request: ${String(cfg.method || "").toUpperCase()} ${cfg.baseURL || ""}${cfg.url || ""}`,
    );
  }
  console.error("Migration failed:", httpStatus(err) || "", err?.message ?? err);
  if (err?.data) console.error("Server response:", JSON.stringify(err.data, null, 2));
  process.exit(1);
});
