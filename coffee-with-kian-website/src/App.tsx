import { Header, SectionRail } from "@/components/header";
import { Hero } from "@/components/hero";
import { Beans } from "@/components/beans";
import { Machines } from "@/components/machines";
import { Bootstrap } from "@/components/bootstrap";
import { Studio } from "@/components/studio";
import { Proof } from "@/components/proof";
import { Closing } from "@/components/closing";
import { CartProvider } from "@/components/cart";
import { fallbackBeans, fallbackMachines } from "@/lib/catalog";

export default function App() {
  // The Next.js build loaded products from Postgres with a catalogue fallback;
  // in the Vite port the catalogue is the data source.
  const beans = fallbackBeans;
  const machines = fallbackMachines;

  return (
    <CartProvider>
      <main id="top">
        <Header />
        <SectionRail />
        <Hero />
        <Beans products={beans} />
        <Machines products={machines} />
        <Bootstrap />
        <Studio />
        <Proof />
        <Closing />
      </main>
    </CartProvider>
  );
}
