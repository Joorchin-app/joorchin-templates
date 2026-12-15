"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/client";

export interface GeneralSettings {
  storeName: string;
  storeNameEn: string;
  tagline: string;
  phone: string;
  mobile: string;
  whatsapp: string;
  address: string;
  hours: string;
  instagram: string;
  telegram: string;
  email: string;
  currency: string;
  deliveryFee: number;
  freeDeliveryOver: number;
  minOrder: number;
}

export interface UiSettings {
  ticker: string;
  announcement: string;
}

export interface SiteSettings {
  general: Partial<GeneralSettings>;
  ui: Partial<UiSettings>;
}

let cached: SiteSettings | null = null;
let inFlight: Promise<SiteSettings> | null = null;

function fallback(): SiteSettings {
  return {
    general: { storeName: "لوتکا", currency: "تومان" },
    ui: {},
  };
}

async function load(): Promise<SiteSettings> {
  if (cached) return cached;
  if (!inFlight) {
    inFlight = api<{ settings: SiteSettings }>("/api/settings")
      .then((res) => {
        cached = { general: res.settings?.general ?? {}, ui: res.settings?.ui ?? {} };
        return cached;
      })
      .catch(() => fallback())
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
}

/** Shared, cached site configuration for client components. */
export function useSettings(): SiteSettings & { ready: boolean } {
  const [settings, setSettings] = useState<SiteSettings>(() => cached ?? fallback());

  useEffect(() => {
    let alive = true;
    load().then((value) => {
      if (alive) setSettings(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  return { ...settings, ready: cached !== null };
}
