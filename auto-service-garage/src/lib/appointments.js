export const services = [
  { id: "maintenance", price: 65, minutes: 45 },
  { id: "brakes", price: 45, minutes: 60 },
  { id: "diagnostics", price: 55, minutes: 45 },
  { id: "tires", price: 35, minutes: 30 },
];
export const timeWindows = ["09:00–11:00", "11:00–13:00", "14:00–16:00"];

// Use the visitor's local calendar day, not UTC (which can roll over early).
export function localDay(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function appointmentPayload(values, now = new Date()) {
  const text = (key) => String(values[key] ?? "").trim();
  const payload = Object.fromEntries(
    [
      "name",
      "phone",
      "vehicle",
      "service",
      "preferredDate",
      "preferredTime",
      "note",
      "language",
    ].map((key) => [key, text(key)]),
  );
  payload.phone = payload.phone
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
  const limits = {
    name: [1, 120],
    phone: [7, 30],
    vehicle: [2, 160],
    note: [0, 2000],
  };
  for (const [key, [min, max]] of Object.entries(limits)) {
    if (payload[key].length < min || payload[key].length > max)
      throw new Error("invalid");
  }
  if (!/^[+\d\s().-]+$/.test(payload.phone)) throw new Error("invalid");
  if (
    !services.some((service) => service.id === payload.service) ||
    !timeWindows.includes(payload.preferredTime) ||
    !["en", "fa"].includes(payload.language)
  )
    throw new Error("invalid");
  const date = payload.preferredDate;
  const parsed = new Date(`${date}T12:00:00`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(parsed.getTime()) ||
    localDay(parsed) !== date ||
    date < localDay(now)
  )
    throw new Error("dateError");
  return payload;
}

// The only write path. No local fallback, booking inventory, or pretend success.
export async function submitAppointment(values, { appId, createEntity, now }) {
  if (!String(appId || "").trim()) throw new Error("unconfigured");
  const payload = appointmentPayload(values, now);
  return await createEntity("servicerequest", payload);
}
