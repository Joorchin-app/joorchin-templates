import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { SEED_ENROLLMENTS } from "@/site/data/dashboard";
const STORAGE_KEY = "skillforge.enrollments.v1";
function loadEnrollments() { return {};
}
const StoreContext = createContext(null);
function StoreProvider({ children }) {
  const [enrollments, setEnrollments] = useState(loadEnrollments);
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);
  const notify = useCallback(
    (message, kind = "success") => {
      const id = ++counter.current;
      setToasts((t) => [...t.slice(-2), { id, message, kind }]);
      window.setTimeout(() => dismiss(id), 3400);
    },
    [dismiss]
  );
  const enroll = () => { throw new Error("Course enrollment requires a real access integration."); };
  const enrollMany = enroll;
  const value = useMemo(
    () => ({
      enrollments,
      enroll,
      enrollMany,
      isEnrolled: (slug) => Boolean(enrollments[slug]),
      toasts,
      notify,
      dismiss
    }),
    [enrollments, enroll, enrollMany, toasts, notify, dismiss]
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
export {
  StoreProvider,
  useStore
};
