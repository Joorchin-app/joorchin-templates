import { Header, SectionRail } from "@/site/components/header";
import { Hero } from "@/site/components/hero";
import { Beans } from "@/site/components/beans";
import { Machines } from "@/site/components/machines";
import { Bootstrap } from "@/site/components/bootstrap";
import { Studio } from "@/site/components/studio";
import { Proof } from "@/site/components/proof";
import { Closing } from "@/site/components/closing";
import { CartProvider } from "@/site/components/cart";
import { fallbackBeans, fallbackMachines } from "@/site/lib/catalog";
function App() {
  const beans = fallbackBeans;
  const machines = fallbackMachines;
  return <CartProvider>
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
    </CartProvider>;
}
export {
  App as default
};
