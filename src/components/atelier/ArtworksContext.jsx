import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ARTWORKS, CATEGORIES } from "@/data/artworks";

const STORAGE_KEY = "monograph_atelier_artworks_v1";

const ArtworksContext = createContext(null);

function readStored() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    return parsed.filter((item) => item && typeof item === "object" && item.id != null && item.frame);
  } catch {
    return null;
  }
}

function persist(artworks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(artworks));
  } catch {
    /* storage may be unavailable in private mode; UI stays usable */
  }
}

export function ArtworksProvider({ children }) {
  const [artworks, setArtworks] = useState(ARTWORKS);
  const [cmsOpen, setCmsOpen] = useState(false);
  const [lightbox, setLightbox] = useState({ open: false, id: null, context: "portfolio" });
  const [filter, setFilter] = useState("all");
  const [layoutMode, setLayoutMode] = useState("museum");
  const [toast, setToast] = useState("");

  // Hydrate from localStorage after mount (avoids SSR/first-paint mismatch).
  useEffect(() => {
    const stored = readStored();
    if (stored) setArtworks(stored);
  }, []);

  const notify = useCallback((message) => {
    setToast(message);
    window.clearTimeout(notify._timer);
    notify._timer = window.setTimeout(() => setToast(""), 4200);
  }, []);

  const addArtwork = useCallback((input) => {
    setArtworks((current) => {
      const nextId = current.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
      const category = input.category || "architecture";
      const categoryName =
        CATEGORIES.find((c) => c.id === category)?.name || "معماری و فضا";
      const spans = ["md:col-span-8", "md:col-span-4", "md:col-span-5", "md:col-span-7", "md:col-span-6"];
      const created = {
        id: nextId,
        frame: input.frame?.trim() || `${String(nextId).padStart(2, "0")}A`,
        title: input.title?.trim() || "بدون عنوان",
        category,
        catName: categoryName,
        year: input.year?.trim() || "۱۴۰۵",
        location: input.location?.trim() || "تهران",
        camera: input.camera?.trim() || "HASSELBLAD X2D 100C",
        lens: input.lens?.trim() || "55MM F/2.5",
        exposure: input.exposure?.trim() || "1/250S · ISO 64",
        span: spans[nextId % spans.length],
        aspect: input.aspect || "aspect-[4/3]",
        note: input.note?.trim() || "اثر تازه ثبت‌شده در مجموعه آتلیه مونوگراف.",
        ...(input.imageKey ? { imageKey: input.imageKey } : {}),
        ...(input.imageUrl ? { imageUrl: input.imageUrl.trim() } : {}),
      };
      const next = [created, ...current];
      persist(next);
      return next;
    });
  }, []);

  const deleteArtwork = useCallback((id) => {
    setArtworks((current) => {
      if (current.length <= 1) return current;
      const next = current.filter((item) => item.id !== id);
      persist(next);
      return next;
    });
  }, []);

  const resetArtworks = useCallback(() => {
    setArtworks(ARTWORKS);
    persist(ARTWORKS);
  }, []);

  const counts = useMemo(() => {
    const map = { all: artworks.length };
    for (const item of artworks) map[item.category] = (map[item.category] || 0) + 1;
    return map;
  }, [artworks]);

  const filtered = useMemo(
    () => (filter === "all" ? artworks : artworks.filter((item) => item.category === filter)),
    [artworks, filter],
  );

  const openLightbox = useCallback((id, context = "portfolio") => {
    setLightbox({ open: true, id, context });
  }, []);
  const closeLightbox = useCallback(() => {
    setLightbox((current) => ({ ...current, open: false }));
  }, []);

  const value = useMemo(
    () => ({
      artworks,
      counts,
      filtered,
      filter,
      setFilter,
      layoutMode,
      setLayoutMode,
      cmsOpen,
      setCmsOpen,
      lightbox,
      openLightbox,
      closeLightbox,
      addArtwork,
      deleteArtwork,
      resetArtworks,
      toast,
      notify,
    }),
    [
      artworks,
      counts,
      filtered,
      filter,
      layoutMode,
      cmsOpen,
      lightbox,
      openLightbox,
      closeLightbox,
      addArtwork,
      deleteArtwork,
      resetArtworks,
      toast,
      notify,
    ],
  );

  return <ArtworksContext.Provider value={value}>{children}</ArtworksContext.Provider>;
}

export function useArtworks() {
  const context = useContext(ArtworksContext);
  if (!context) throw new Error("useArtworks must be used inside ArtworksProvider");
  return context;
}

export default ArtworksContext;
