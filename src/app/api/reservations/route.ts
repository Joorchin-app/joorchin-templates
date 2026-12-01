import { NextResponse } from "next/server";

import { isLocale, normalizeLocale } from "@/i18n/config";
import { translatorFor } from "@/i18n/server";
import { addDays, hoursForDate, isValidISODate, slotsForDate, todayISO } from "@/lib/hours";
import { createReservation, listReservations } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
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

  const locale = isLocale(body.locale) ? normalizeLocale(body.locale) : "en";
  const { t } = translatorFor(locale);
  const errors: Record<string, string> = {};

  const name = str(body.name, 80);
  const email = str(body.email, 160);
  const phone = str(body.phone, 32);
  const date = str(body.date, 10);
  const time = str(body.time, 5);
  const occasion = str(body.occasion, 60) || null;
  const notes = str(body.notes, 500) || null;
  const partySize = Number(body.partySize);

  if (name.length < 2) errors.name = t("form.errors.name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = t("form.errors.email");
  if (phone.replace(/\D/g, "").length < 10) errors.phone = t("form.errors.phone");

  if (!isValidISODate(date)) {
    errors.date = t("form.errors.date");
  } else {
    const today = todayISO();
    const horizon = addDays(today, 60);
    if (date < today) errors.date = t("form.errors.datePast");
    else if (date > horizon) errors.date = t("form.errors.dateHorizon");
    else if (!hoursForDate(date) || hoursForDate(date)?.closed) errors.date = t("form.errors.dateClosed");
  }

  const validSlots = isValidISODate(date) ? slotsForDate(date) : [];
  if (!time || !validSlots.includes(time)) errors.time = t("form.errors.time");
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 8) errors.partySize = t("form.errors.partySize");

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: t("form.errors.generic"), errors }, { status: 422 });
  }

  try {
    const reservation = await createReservation({
      name,
      email,
      phone,
      date,
      time,
      partySize,
      occasion,
      notes,
      locale,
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
          partySize: reservation.partySize,
          locale: reservation.locale,
          status: reservation.status,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[reservations] create failed:", error);
    return NextResponse.json({ ok: false, error: t("form.errors.server") }, { status: 503 });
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
