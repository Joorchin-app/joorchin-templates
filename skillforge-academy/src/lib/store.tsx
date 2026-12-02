import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SEED_ENROLLMENTS } from "@/data/dashboard";

export interface Enrollment {
  slug: string;
  enrolledAt: string;
  progress: number;
}

export type ToastKind = "success" | "info";
export interface Toast {
  id: number;
  message: string;
  kind: ToastKind;
}

interface StoreValue {
  enrollments: Record<string, Enrollment>;
  enroll: (slug: string) => void;
  enrollMany: (slugs: string[]) => void;
  isEnrolled: (slug: string) => boolean;
  toasts: Toast[];
  notify: (message: string, kind?: ToastKind) => void;
  dismiss: (id: number) => void;
}

const STORAGE_KEY = "skillforge.enrollments.v1";

function loadEnrollments(): Record<string, Enrollment> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed as Record<string, Enrollment>;
    }
  } catch {
    /* fall through to seed */
  }
  const seeded: Record<string, Enrollment> = {};
  for (const e of SEED_ENROLLMENTS) seeded[e.slug] = { ...e };
  return seeded;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [enrollments, setEnrollments] = useState<Record<string, Enrollment>>(loadEnrollments);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(enrollments));
    } catch {
      /* storage may be unavailable */
    }
  }, [enrollments]);

  const dismiss = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, kind: ToastKind = "success") => {
      const id = ++counter.current;
      setToasts((t) => [...t.slice(-2), { id, message, kind }]);
      window.setTimeout(() => dismiss(id), 3400);
    },
    [dismiss],
  );

  const enroll = useCallback((slug: string) => {
    setEnrollments((prev) =>
      prev[slug] ? prev : { ...prev, [slug]: { slug, enrolledAt: new Date().toISOString(), progress: 0 } },
    );
  }, []);

  const enrollMany = useCallback((slugs: string[]) => {
    setEnrollments((prev) => {
      const next = { ...prev };
      const now = new Date().toISOString();
      for (const s of slugs) if (!next[s]) next[s] = { slug: s, enrolledAt: now, progress: 0 };
      return next;
    });
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      enrollments,
      enroll,
      enrollMany,
      isEnrolled: (slug) => Boolean(enrollments[slug]),
      toasts,
      notify,
      dismiss,
    }),
    [enrollments, enroll, enrollMany, toasts, notify, dismiss],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
