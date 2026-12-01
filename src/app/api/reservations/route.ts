import { NextResponse } from "next/server";

import { createReservation, listReservations } from "@/lib/queries";
import { addDays, hoursForDate, isValidISODate, slotsForDate, todayISO } from "@/lib/hours";
import { DEFAULT_LOCALE, getDict, isLocale } from "@/i18n/config";

export const dynamic = "force-dynamic";

const SERVICES = ["dinner", "brunch", "counter"] as const;

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  date?: unknown;
  time?: unknown;
  partySize?: unknown;
  occasion?: unknown;
  notes?: unknown;
  locale?: unknown;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request body." }, { status: 400 });
  }

  const locale = isLocale(typeof body.locale === "string" ? body.locale : undefined)
    ? (body.locale as "en" | "fa")
    : DEFAULT_LOCALE;
  const errors = getDict(locale).reserve.errors;
  const found: Record<string, string> = {};

  const name = str(body.name, 80);
  const email = str(body.email, 160);
  const phone = str(body.phone, 32);
  const serviceRaw = str(body.service, 20) || "dinner";
  const date = str(body.date, 10);
  const time = str(body.time, 5);
  const occasion = str(body.occasion, 60) || null;
  const notes = str(body.notes, 500) || null;
  const partySize = Number(body.partySize);

  if (name.length < 2) found.name = errors.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) found.email = errors.email;
  if (phone.replace(/\D/g, "").length < 10) found.phone = errors.phone;

  const service = (SERVICES as readonly string[]).includes(serviceRaw) ? serviceRaw : "dinner";

  if (!isValidISODate(date)) {
    found.date = errors.date;
  } else {
    const today = todayISO();
    const horizon = addDays(today, 60);
    if (date < today) found.date = errors.datePast;
    else if (date > horizon) found.date = errors.dateFar;
    else if (!hoursForDate(date) || hoursForDate(date)?.closed) found.date = errors.dateClosed;
  }

  const validSlots = isValidISODate(date) ? slotsForDate(date) : [];
  if (!time || !validSlots.includes(time)) found.time = errors.time;

  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 8) found.partySize = errors.party;

  if (Object.keys(found).length > 0) {
    return NextResponse.json({ ok: false, error: errors.generic, errors: found }, { status: 422 });
  }

  try {
    const reservation = await createReservation({
      name,
      email,
      phone,
      service,
      date,
      time,
      partySize,
      occasion,
      notes,
    });
    return NextResponse.json(
      {
        ok: true,
        code: reservation.code,
        reservation: {
          id: reservation.id,
          name: reservation.name,
          date: reservation.date,
          time: reservation.time,
          service: reservation.service,
          partySize: reservation.partySize,
          status: reservation.status,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[reservations] create failed:", error);
    return NextResponse.json({ ok: false, error: errors.unreachable }, { status: 503 });
  }
}

export async function GET() {
  try {
    const rows = await listReservations(60);
    return NextResponse.json({ ok: true, count: rows.length, reservations: rows });
  } catch (error) {
    console.error("[reservations] list failed:", error);
    return NextResponse.json({ ok: false, error: "Could not load reservations." }, { status: 503 });
  }
}
