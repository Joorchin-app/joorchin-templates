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
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { createTranslator } from "@/i18n/translate";
import type { NewReservation, Reservation } from "@/lib/data";

const KEY = "eo-reservations-v1";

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

const makeCode = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `EO-${out}`;
};

export async function createReservation(
  input: NewReservation,
): Promise<{ ok: true; code: string; reservation: Reservation }> {
  const { t } = createTranslator(dictionaries[input.locale], dictionaries.en);
  const errors: Record<string, string> = {};

  const name = input.name.trim().slice(0, 80);
  const email = input.email.trim().slice(0, 160);
  const phone = input.phone.trim().slice(0, 32);
  const occasion = input.occasion?.trim().slice(0, 60) || null;
  const notes = input.notes?.trim().slice(0, 500) || null;
  const partySize = Number(input.partySize);

  if (name.length < 2) errors.name = t("form.errors.name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = t("form.errors.email");
  if (phone.replace(/\D/g, "").length < 10) errors.phone = t("form.errors.phone");

  if (!isValidISODate(input.date)) {
    errors.date = t("form.errors.date");
  } else {
    const today = todayISO();
    const horizon = addDays(today, 60);
    if (input.date < today) errors.date = t("form.errors.datePast");
    else if (input.date > horizon) errors.date = t("form.errors.dateHorizon");
    else if (!hoursForDate(input.date) || hoursForDate(input.date)?.closed)
      errors.date = t("form.errors.dateClosed");
  }

  const validSlots = isValidISODate(input.date) ? slotsForDate(input.date) : [];
  if (!input.time || !validSlots.includes(input.time)) errors.time = t("form.errors.time");
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 8)
    errors.partySize = t("form.errors.partySize");

  if (Object.keys(errors).length > 0) {
    throw Object.assign(new Error(t("form.errors.generic")), { errors });
  }

  const row: Reservation = {
    id: Date.now(),
    code: makeCode(),
    name,
    email,
    phone,
    date: input.date,
    time: input.time,
    partySize,
    occasion,
    notes,
    locale: input.locale,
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

export function getLocale(input?: Locale): Locale {
  return input ?? "en";
}
