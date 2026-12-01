import { createContext, useCallback, useContext, useMemo, useState } from "react";

/* Cross-section navigation: "Book" buttons anywhere prefill the booking form,
   coach cards filter the schedule. Pure UI state — no data is written here. */

export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [request, setRequest] = useState(null);
  const [coachRequest, setCoachRequest] = useState(null);

  const requestBooking = useCallback((r = {}) => {
    setRequest({ ...r, nonce: Date.now() });
    scrollToId("book");
  }, []);

  const showCoachClasses = useCallback((coachId) => {
    setCoachRequest({ coachId, nonce: Date.now() });
    scrollToId("schedule");
  }, []);

  const value = useMemo(() => ({ request, requestBooking, coachRequest, showCoachClasses }), [request, requestBooking, coachRequest, showCoachClasses]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
