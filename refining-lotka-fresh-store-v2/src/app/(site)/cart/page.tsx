import type { Metadata } from "next";
import CartView from "@/components/site/CartView";
import { getSiteConfig } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "سبد خرید" };

export default async function CartPage() {
  const site = await getSiteConfig();
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <header className="mb-8 border-b-4 border-pine pb-6">
        <span className="eyebrow text-persimmon">سبد خرید</span>
        <h1 className="mt-3 font-display text-[clamp(1.7rem,4vw,2.8rem)] leading-[1.2] text-pine">
          سفارش شما
        </h1>
      </header>
      <CartView
        currency={site.currency}
        freeShippingFrom={site.freeShippingFrom}
        phoneHref={site.phoneHref}
      />
    </div>
  );
}
