// Client-side mock for the former Next.js API routes (/api/reservations,
// /api/menu, /api/health). The database is dropped in the Vite port; data comes
// from the seed catalogue and submissions are validated + stored locally.

import {
  addDays,
  hoursForDate,
  isValidISODate,
  slotsForDate,
  todayISO,
} from "@/lib/hours";
import { getDict } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import type { NewReservation, Reservation } from "@/lib/data";

const KEY = "eo2-reservations-v1";

function delay<T>(value: T, ms = 450): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function loadReservations(): Reservation[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Reservation[];
  } catch {
    /* ignore */
  }
  return [];
}

function saveReservations(rows: Reservation[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(rows));
  } catch {
    /* ignore */
  }
}

const SERVICES = ["dinner", "brunch", "counter"] as const;

const makeCode = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `EO-${out}`;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function createReservation(
  input: NewReservation,
): Promise<{ ok: true; code: string; reservation: Reservation }> {
  const { reserve } = getDict(input.locale);
  const errors = reserve.errors;
  const found: Record<string, string> = {};

  const name = str(input.name, 80);
  const email = str(input.email, 160);
  const phone = str(input.phone, 32);
  const serviceRaw = str(input.service, 20) || "dinner";
  const date = str(input.date, 10);
  const time = str(input.time, 5);
  const occasion = str(input.occasion ?? "", 60) || null;
  const notes = str(input.notes ?? "", 500) || null;
  const partySize = Number(input.partySize);

  if (name.length < 2) found.name = errors.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) found.email = errors.email;
  if (phone.replace(/\D/g, "").length < 10) found.phone = errors.phone;
  if (!SERVICES.includes(serviceRaw as (typeof SERVICES)[number]))
    found.service = errors.service;

  if (!isValidISODate(date)) {
    found.date = errors.date;
  } else {
    const today = todayISO();
    const horizon = addDays(today, 60);
    if (date < today) found.date = errors.datePast;
    else if (date > horizon) found.date = errors.dateHorizon;
    else if (!hoursForDate(date) || hoursForDate(date)?.closed) found.date = errors.dateClosed;
  }

  const validSlots = isValidISODate(date) ? slotsForDate(date) : [];
  if (!time || !validSlots.includes(time)) found.time = errors.time;
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 8)
    found.partySize = errors.partySize;

  if (Object.keys(found).length > 0) {
    throw Object.assign(new Error(Object.values(found)[0]), { errors: found });
  }

  const row: Reservation = {
    id: Date.now(),
    code: makeCode(),
    name,
    email,
    phone,
    service: serviceRaw,
    date,
    time,
    partySize,
    occasion,
    notes,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  const rows = loadReservations();
  rows.push(row);
  saveReservations(rows);

  return delay({ ok: true, code: row.code, reservation: row }, 500);
}

export async function listReservations(limit = 80): Promise<Reservation[]> {
  const rows = loadReservations();
  return rows
    .sort((a, b) =>
      a.date === b.date
        ? a.time.localeCompare(b.time) || b.id - a.id
        : a.date.localeCompare(b.date),
    )
    .slice(0, limit);
}

export function resolveLocale(value: string | undefined): Locale {
  return value === "en" || value === "fa" ? value : "fa";
}
