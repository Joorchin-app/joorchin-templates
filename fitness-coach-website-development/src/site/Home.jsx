import { Footer, Header, Rail } from "@/site/components/Chrome";
import { Hero } from "@/site/components/Hero";
import { Marquee } from "@/site/components/ui";
import { CoachNote, Method, Pains } from "@/site/components/Story";
import { Programs } from "@/site/components/Programs";
import { Results, TheWeek } from "@/site/components/Results";
import { Pricing } from "@/site/components/Pricing";
import { Booking, Starter } from "@/site/components/Convert";
import { Faq } from "@/site/components/Faq";
import { TICKER } from "@/site/data/seed";
function App() {
  return <div className="grain min-h-screen bg-paper text-ink">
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
    </div>;
}
export {
  App as default
};
