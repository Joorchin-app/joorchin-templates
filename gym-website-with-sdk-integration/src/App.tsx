import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Footer, Header, MobileCta, SideRail } from "./components/Chrome";
import { Hero } from "./components/Hero";
import { Method } from "./components/Method";
import { Programs, Timetable } from "./components/Programs";
import { Coaches } from "./components/Coaches";
import { Membership, Proof } from "./components/Membership";
import { Floor } from "./components/Floor";
import { Join } from "./components/Join";
import { SECTIONS } from "./lib/data";
import { flushLeadQueue, pingBackend, type BackendStatus } from "./lib/backend";

export default function App() {
  const [status, setStatus] = useState<BackendStatus>("checking");
  const [active, setActive] = useState("top");

  useEffect(() => {
    let mounted = true;
    pingBackend().then((result) => mounted && setStatus(result));
    flushLeadQueue().then((flushed) => {
      if (flushed > 0) console.info(`[joorchin] synced ${flushed} queued lead(s)`);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          const match = SECTIONS.find((s) => s.id === visible[0].target.id);
          if (match) setActive(match.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SideRail active={active} />
      <div className="pb-[54px] lg:ml-14 lg:pb-0">
        <Header status={status} />
        <main>
          <Hero />
          <Method />
          <Programs />
          <Timetable />
          <Coaches />
          <Membership />
          <Proof />
          <Floor />
          <Join status={status} />
        </main>
        <Footer />
      </div>
      <MobileCta />
    </MotionConfig>
  );
}
