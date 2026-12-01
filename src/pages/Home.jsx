import { useCallback, useEffect, useState } from "react";
import { useCopy } from "@/lib/copy.js";
import SiteHeader, { scrollToSection } from "@/components/SiteHeader.jsx";
import Hero from "@/components/Hero.jsx";
import Marquee from "@/components/Marquee.jsx";
import Classes from "@/components/Classes.jsx";
import Schedule from "@/components/Schedule.jsx";
import Trainers from "@/components/Trainers.jsx";
import Pricing from "@/components/Pricing.jsx";
import Results from "@/components/Results.jsx";
import Booking from "@/components/Booking.jsx";
import Footer from "@/components/Footer.jsx";
import MobileBookBar from "@/components/MobileBookBar.jsx";

export default function Home() {
  const { t, locale } = useCopy();
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingRequest, setBookingRequest] = useState(null);
  const [coachRequest, setCoachRequest] = useState(null);

  const requestBooking = useCallback((options = {}) => {
    setBookingRequest({ ...options, nonce: Date.now() });
    scrollToSection("book");
  }, []);

  const showCoach = useCallback((coachId) => {
    setCoachRequest({ coachId, nonce: Date.now() });
    scrollToSection("schedule");
  }, []);

  const bookSession = useCallback((sessionId) => requestBooking({ sessionId }), [requestBooking]);
  const bookClass = useCallback((classId) => requestBooking({ classId }), [requestBooking]);
  const bookPlan = useCallback((plan) => requestBooking({ plan }), [requestBooking]);
  const bookTrial = useCallback(() => requestBooking({ plan: "trial" }), [requestBooking]);

  // Keep the document title and description in the active language.
  useEffect(() => {
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.description"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 font-sans text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-volt focus:px-4 focus:py-2 focus:font-cond focus:font-bold focus:uppercase focus:text-black"
      >
        {t("nav.skip")}
      </a>
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} onBook={bookTrial} />
      <main id="main">
        <Hero onBook={bookTrial} onBookSession={bookSession} />
        <Marquee />
        <Classes onBookClass={bookClass} />
        <Schedule coachRequest={coachRequest} onBookSession={bookSession} />
        <Trainers onShowCoach={showCoach} />
        <Pricing onPlan={bookPlan} />
        <Results onBookClass={bookClass} />
        <Booking request={bookingRequest} />
      </main>
      <Footer />
      <MobileBookBar hidden={menuOpen} onBook={bookTrial} />
    </div>
  );
}
