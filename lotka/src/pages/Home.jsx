/**
 * tazeh market — storefront home page.
 *
 * Ported from the source app's single-page storefront onto the Joorchin native
 * scaffold. Composes the header, hero, benefits, shop (ecommerce-backed),
 * category discovery, weekly planner, promise, delivery, freshness care,
 * recipe ideas, FAQ, newsletter and footer, plus the cart drawer and the
 * product / delivery / tracking / contact / privacy dialogs.
 *
 * Persistence is Joorchin's: products + cart + orders via the ecommerce plugin,
 * contact messages and newsletter submissions via the Forms plugin. The owner
 * configures the `newsletter` form after import; no backend code is written here.
 */

import { useCallback, useState } from "react";
import { LanguageProvider } from "@/components/storefront/LanguageContext.jsx";
import Header from "@/components/storefront/Header";
import CartDrawer from "@/components/storefront/CartDrawer";
import ProductDialog from "@/components/storefront/ProductDialog";
import DeliveryDialog from "@/components/storefront/DeliveryDialog";
import { TrackingDialog, ContactDialog, PrivacyDialog } from "@/components/storefront/MiscDialogs";
import Shop from "@/components/storefront/Shop";
import {
  Hero,
  Benefits,
  CategoryDiscovery,
  WeeklyPlanner,
  Promise,
  DeliveryBanner,
  FreshnessCare,
  RecipeIdeas,
  Faq,
  Newsletter,
  Footer,
} from "@/components/storefront/Sections";

function Storefront() {
  const [cartOpen, setCartOpen] = useState(false);
  const [product, setProduct] = useState(null);
  const [productOpen, setProductOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const openProduct = useCallback((p) => {
    setProduct(p);
    setProductOpen(true);
  }, []);

  const closeProduct = useCallback(() => setProductOpen(false), []);

  const navigate = useCallback((hash) => {
    const id = hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <Header
        onOpenCart={() => setCartOpen(true)}
        onNavigate={navigate}
      />

      <main>
        <Hero onShop={() => navigate("shop")} onOpenDelivery={() => setDeliveryOpen(true)} />
        <Benefits />
        <CategoryDiscovery onShop={navigate} />
        <Shop onOpenProduct={openProduct} />
        <WeeklyPlanner onShop={navigate} />
        <Promise />
        <DeliveryBanner onOpenDelivery={() => setDeliveryOpen(true)} />
        <FreshnessCare />
        <RecipeIdeas />
        <Faq />
        <Newsletter />
      </main>

      <Footer
        onOpenContact={() => setContactOpen(true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTracking={() => setTrackingOpen(true)}
        onOpenDelivery={() => setDeliveryOpen(true)}
      />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductDialog product={product} open={productOpen} onClose={closeProduct} />
      <DeliveryDialog open={deliveryOpen} onClose={() => setDeliveryOpen(false)} />
      <TrackingDialog open={trackingOpen} onClose={() => setTrackingOpen(false)} />
      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}

export default function Home() {
  return (
    <LanguageProvider defaultLang="fa">
      <Storefront />
    </LanguageProvider>
  );
}
