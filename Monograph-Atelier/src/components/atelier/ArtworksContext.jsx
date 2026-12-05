import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createEntity, deleteEntity, listEntities, track } from "@/api/joorchin";
import { isOwnerStudioPreview } from "@/api/auth";
import { ARTWORKS, CATEGORIES, CATEGORY_NAMES } from "@/data/artworks";

const STORAGE_KEY = "monograph_atelier_artworks_v1";
const SPANS = ["md:col-span-8", "md:col-span-4", "md:col-span-5", "md:col-span-7", "md:col-span-6"];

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

function normalizeArtwork(row, index = 0) {
  const category = row.category || "architecture";
  const id = row._id || row.id || `art-${index}`;
  return {
    ...row,
    id,
    frame: row.frame || `${String(index + 1).padStart(2, "0")}A`,
    title: row.title || "بدون عنوان",
    category,
    catName: row.catName || CATEGORY_NAMES[category] || "معماری و فضا",
    year: row.year || "۱۴۰۵",
    location: row.location || "تهران",
    camera: row.camera || "HASSELBLAD X2D 100C",
    lens: row.lens || "55MM F/2.5",
    exposure: row.exposure || "1/250S · ISO 64",
    span: row.span || SPANS[index % SPANS.length],
    aspect: row.aspect || "aspect-[4/3]",
    note: row.note || "اثر ثبت‌شده در مجموعه آتلیه مونوگراف.",
  };
}

export function ArtworksProvider({ children }) {
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  const [artworks, setArtworks] = useState(ARTWORKS);
  const [usingFallback, setUsingFallback] = useState(true);
  const [isLoadingArtworks, setIsLoadingArtworks] = useState(configured);
  const [isSavingArtwork, setIsSavingArtwork] = useState(false);
  const [artworksError, setArtworksError] = useState("");
  const [cmsOpen, setCmsOpen] = useState(false);
  const [lightbox, setLightbox] = useState({ open: false, id: null, context: "portfolio" });
  const [filter, setFilter] = useState("all");
  const [layoutMode, setLayoutMode] = useState("museum");
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef(null);

  const notify = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 4200);
  }, []);

  const refreshArtworks = useCallback(async () => {
    if (!configured) {
      const stored = readStored();
      if (stored) {
        setArtworks(stored);
        setUsingFallback(false);
      } else {
        setArtworks(ARTWORKS);
        setUsingFallback(true);
      }
      setIsLoadingArtworks(false);
      return;
    }

    setIsLoadingArtworks(true);
    setArtworksError("");
    try {
      const rows = await listEntities("artwork", { sort: "-created_at", limit: 100 });
      if (Array.isArray(rows) && rows.length > 0) {
        setArtworks(rows.map((row, idx) => normalizeArtwork(row, idx)));
        setUsingFallback(false);
      } else {
        setArtworks(ARTWORKS);
        setUsingFallback(true);
      }
    } catch (error) {
      setArtworks(ARTWORKS);
      setUsingFallback(true);
      setArtworksError(error instanceof Error ? error.message : "خطا در دریافت آثار از سرور.");
    } finally {
      setIsLoadingArtworks(false);
    }
  }, [configured]);

  useEffect(() => {
    let active = true;
    if (!configured) {
      Promise.resolve().then(() => {
        if (!active) return;
        const stored = readStored();
        if (stored) {
          setArtworks(stored);
          setUsingFallback(false);
        }
        setIsLoadingArtworks(false);
      });
      return () => {
        active = false;
      };
    }

    listEntities("artwork", { sort: "-created_at", limit: 100 })
      .then((rows) => {
        if (!active) return;
        if (Array.isArray(rows) && rows.length > 0) {
          setArtworks(rows.map((row, idx) => normalizeArtwork(row, idx)));
          setUsingFallback(false);
        } else {
          setArtworks(ARTWORKS);
          setUsingFallback(true);
        }
      })
      .catch((error) => {
        if (!active) return;
        setArtworks(ARTWORKS);
        setUsingFallback(true);
        setArtworksError(error instanceof Error ? error.message : "خطا در دریافت آثار از سرور.");
      })
      .finally(() => {
        if (active) setIsLoadingArtworks(false);
      });

    return () => {
      active = false;
    };
  }, [configured]);

  const addArtwork = useCallback(
    async (input) => {
      const category = input.category || "architecture";
      const categoryName = CATEGORIES.find((c) => c.id === category)?.name || "معماری و فضا";
      const nextIndex = artworks.length + 1;
      const payload = {
        frame: input.frame?.trim() || `${String(nextIndex).padStart(2, "0")}A`,
        title: input.title?.trim() || "بدون عنوان",
        category,
        catName: categoryName,
        year: input.year?.trim() || "۱۴۰۵",
        location: input.location?.trim() || "تهران",
        camera: input.camera?.trim() || "HASSELBLAD X2D 100C",
        lens: input.lens?.trim() || "55MM F/2.5",
        exposure: input.exposure?.trim() || "1/250S · ISO 64",
        span: SPANS[nextIndex % SPANS.length],
        aspect: input.aspect || "aspect-[4/3]",
        note: input.note?.trim() || "اثر تازه ثبت‌شده در مجموعه آتلیه مونوگراف.",
        ...(input.imageKey ? { imageKey: input.imageKey } : {}),
        ...(input.imageUrl ? { imageUrl: input.imageUrl.trim() } : {}),
      };

      if (!configured) {
        let createdItem;
        setArtworks((current) => {
          const nextId = current.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
          createdItem = { id: nextId, ...payload };
          const next = [createdItem, ...current];
          persist(next);
          return next;
        });
        setUsingFallback(false);
        return { ok: true, item: createdItem };
      }

      setIsSavingArtwork(true);
      try {
        const created = await createEntity("artwork", payload);
        const normalized = normalizeArtwork(created, 0);
        setArtworks((current) => (usingFallback ? [normalized] : [normalized, ...current]));
        setUsingFallback(false);
        track("artwork_created", { category });
        return { ok: true, item: normalized };
      } catch (error) {
        const message = error instanceof Error ? error.message : "ثبت اثر در سرور ناموفق بود.";
        notify(message);
        return { ok: false, error: message };
      } finally {
        setIsSavingArtwork(false);
      }
    },
    [artworks.length, configured, notify, usingFallback],
  );

  const deleteArtwork = useCallback(
    async (id) => {
      if (artworks.length <= 1) {
        notify("حذف آخرین اثر ممکن نیست.");
        return { ok: false };
      }

      if (!configured || typeof id !== "string" || id.startsWith("art-")) {
        setArtworks((current) => {
          if (current.length <= 1) return current;
          const next = current.filter((item) => item.id !== id);
          if (!configured) persist(next);
          return next;
        });
        return { ok: true };
      }

      setIsSavingArtwork(true);
      try {
        await deleteEntity("artwork", id);
        setArtworks((current) => {
          const next = current.filter((item) => item.id !== id);
          if (next.length === 0) {
            setUsingFallback(true);
            return ARTWORKS;
          }
          return next;
        });
        track("artwork_deleted");
        return { ok: true };
      } catch (error) {
        const message = error instanceof Error ? error.message : "حذف اثر از سرور ناموفق بود.";
        notify(message);
        return { ok: false, error: message };
      } finally {
        setIsSavingArtwork(false);
      }
    },
    [artworks.length, configured, notify],
  );

  const resetArtworks = useCallback(() => {
    setArtworks(ARTWORKS);
    setUsingFallback(true);
    if (!configured) persist(ARTWORKS);
  }, [configured]);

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

  const isOwnerPreview = isOwnerStudioPreview();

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
      refreshArtworks,
      toast,
      notify,
      configured,
      usingFallback,
      isLoadingArtworks,
      isSavingArtwork,
      artworksError,
      isOwnerPreview,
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
      refreshArtworks,
      toast,
      notify,
      configured,
      usingFallback,
      isLoadingArtworks,
      isSavingArtwork,
      artworksError,
      isOwnerPreview,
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
