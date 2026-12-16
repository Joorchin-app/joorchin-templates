import { useStore } from "./store";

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

export function useSettings(): SiteSettings & { ready: boolean } {
  const { settings } = useStore();
  return { general: settings.general ?? {}, ui: settings.ui ?? {}, ready: true };
}
