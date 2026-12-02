import { useCallback, useState } from "react";
import { BookingForm, type Prefill } from "./components/BookingForm";
import { Classes } from "./components/Classes";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Pricing } from "./components/Pricing";
import { Schedule, type CoachFilter } from "./components/Schedule";
import { StickyBook } from "./components/StickyBook";
import { Stories } from "./components/Stories";
import { Trainers } from "./components/Trainers";
import { Diagonal } from "./components/ui/Diagonal";
import { Marquee } from "./components/ui/Marquee";
import { MARQUEE_LIME, MARQUEE_NEON, type CoachId, type Session } from "./data/content";
import { scrollToId } from "./lib/dom";

export default function App() {
  const [prefill, setPrefill] = useState<Prefill | null>(null);
  const [coach, setCoach] = useState<CoachFilter>("all");

  // Every "Book" button on the page lands here: pre-select, then jump to the form
  const goBook = useCallback((draft?: Partial<Prefill>) => {
    setPrefill({ classId: null, day: null, time: null, sessionId: null, planId: null, ...draft, ts: Date.now() });
    scrollToId("book");
  }, []);

  const bookSession = useCallback(
    (session: Session) =>
      goBook({ classId: session.classId, day: session.day, time: session.time, sessionId: session.id }),
    [goBook]
  );

  const goSchedule = useCallback((coachId?: CoachId) => {
    if (coachId) setCoach(coachId);
    scrollToId("schedule");
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-ink font-body text-bone">
        <Navbar />
        <main>
          <Hero onBook={() => goBook()} onSchedule={() => goSchedule()} onBookSession={bookSession} />

          <Marquee tone="neon" items={MARQUEE_NEON} />

          <Classes onBook={(classId) => goBook({ classId })} />
          <Diagonal from="bg-ink" to="bg-ink-800" accent="bg-neon" />

          <Schedule coach={coach} onCoachChange={setCoach} onBook={bookSession} />
          <Diagonal from="bg-ink-800" to="bg-ink" flip accent="bg-lime" />

          <Trainers onSelectCoach={goSchedule} />
          <Diagonal from="bg-ink" to="bg-ink-800" accent="bg-neon" />

          <Pricing onBook={(plan) => goBook({ planId: plan.id })} />
          <Diagonal from="bg-ink-800" to="bg-ink" flip />

          <Marquee tone="lime" items={MARQUEE_LIME} />

          <Stories />
          <Diagonal from="bg-ink" to="bg-ink-800" accent="bg-neon" />

          <BookingForm prefill={prefill} />
        </main>
        <Footer />
        <StickyBook onClick={() => goBook()} />
      </div>
    </ErrorBoundary>
  );
}
