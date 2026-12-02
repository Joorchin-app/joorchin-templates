import { useState } from "react";
import { LanguageProvider } from "@/lib/pulsefit/i18n.jsx";
import { BookingProvider } from "@/lib/pulsefit/booking-context.jsx";
import { useSite } from "@/lib/pulsefit/data.js";
import { Navbar } from "@/components/pulsefit/Navbar.jsx";
import { Hero } from "@/components/pulsefit/Hero.jsx";
import { Marquee } from "@/components/pulsefit/Marquee.jsx";
import { Classes } from "@/components/pulsefit/Classes.jsx";
import { Schedule } from "@/components/pulsefit/Schedule.jsx";
import { Trainers } from "@/components/pulsefit/Trainers.jsx";
import { Pricing } from "@/components/pulsefit/Pricing.jsx";
import { Results } from "@/components/pulsefit/Results.jsx";
import { Booking } from "@/components/pulsefit/Booking.jsx";
import { Footer } from "@/components/pulsefit/Footer.jsx";
import { MobileBookBar } from "@/components/pulsefit/MobileBookBar.jsx";

function Site() {
  const { t } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="pf-root relative min-h-screen overflow-x-clip bg-ink-950 font-sans text-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-volt focus:px-4 focus:py-2 focus:font-cond focus:font-bold focus:uppercase focus:text-black">
        {t.nav.skip}
      </a>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main">
        <Hero />
        <Marquee />
        <Classes />
        <Schedule />
        <Trainers />
        <Pricing />
        <Results />
        <Booking />
      </main>
      <Footer />
      <MobileBookBar hidden={menuOpen} />
    </div>
  );
}

/** PulseFit Studio — bilingual (EN/FA) boutique gym site. Route "/" in the Joorchin router. */
export default function Home() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <Site />
      </BookingProvider>
    </LanguageProvider>
  );
}
