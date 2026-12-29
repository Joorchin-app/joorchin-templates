import { useEffect } from "react";
import type { PackageCat } from "@/data/catalog";

const EVENT = "imensanat:pick-package";

export type PickDetail = { pkgId: string; cat: PackageCat };

export function pickPackage(detail: PickDetail) {
  window.dispatchEvent(new CustomEvent<PickDetail>(EVENT, { detail }));
}

/** Grids of packages listen here to filter + flash the recommended card. */
export function usePackagePicker(handler: (detail: PickDetail) => void) {
  useEffect(() => {
    const listener = (e: Event) => handler((e as CustomEvent<PickDetail>).detail);
    window.addEventListener(EVENT, listener);
    return () => window.removeEventListener(EVENT, listener);
  }, [handler]);
}
