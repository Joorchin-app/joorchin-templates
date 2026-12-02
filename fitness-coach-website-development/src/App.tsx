import { Footer, Header, Rail } from "@/components/Chrome";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/ui";
import { CoachNote, Method, Pains } from "@/components/Story";
import { Programs } from "@/components/Programs";
import { Results, TheWeek } from "@/components/Results";
import { Pricing } from "@/components/Pricing";
import { Booking, Starter } from "@/components/Convert";
import { Faq } from "@/components/Faq";
import { TICKER } from "@/data/seed";

export default function App() {
  return (
    <div className="grain min-h-screen bg-paper text-ink">
      <a
        href="#top"
        className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>

      <Header />
      <Rail />

      <main>
        <Hero />
        <Marquee items={TICKER} />

        <Pains />
        <CoachNote />
        <Method />

        <Programs />

        <Results />
        <TheWeek />

        <Marquee items={["FREE INTAKE CALL", "NO JOINING FEE", "12-WEEK BLOCKS", "MEASURED, NOT GUESSED"]} inverted={false} slow />

        <Pricing />
        <Starter />
        <Booking />
        <Faq />
      </main>

      <Footer />
    </div>
  );
}
