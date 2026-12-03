import { Link } from "@/lib/router";
import NewsletterForm from "./NewsletterForm";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      ["New in", "/shop?sort=newest"],
      ["Men", "/men"],
      ["Women", "/women"],
      ["The index", "/shop"],
      ["Sale", "/shop?sort=price-asc"],
    ],
  },
  {
    title: "Client care",
    links: [
      ["Shipping & delivery", "/shop"],
      ["Returns within 30 days", "/shop"],
      ["Size & fit guide", "/shop"],
      ["Repairs for life", "/shop"],
      ["Contact the atelier", "/shop"],
    ],
  },
  {
    title: "House",
    links: [
      ["Our mills", "/shop"],
      ["Where it is made", "/shop"],
      ["Journal", "/shop"],
      ["Stockists", "/shop"],
      ["Careers", "/shop"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink bg-band">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="grid gap-10 border-b border-rule py-14 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <p className="display text-5xl">J·T</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A small house cutting clothes for men and women in limited runs. Every piece is
              numbered, every seam can be repaired, nothing is made that we would not wear
              ourselves.
            </p>
            <div className="mt-6 flex gap-4">
              {["Instagram", "Pinterest", "Substack"].map((s) => (
                <a key={s} href="#" className="label link-underline hover:text-vermilion">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="label border-b border-rule pb-3 text-muted">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-sm link-underline hover:text-vermilion">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-8 border-b border-rule py-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="label text-vermilion">10% off your first order</p>
            <p className="display mt-3 text-3xl leading-tight md:text-4xl">
              Join the list. We write once a month, <em className="italic">never more</em>.
            </p>
          </div>
          <NewsletterForm source="footer" />
        </div>

        <div className="flex flex-col gap-3 py-6 text-muted md:flex-row md:items-center md:justify-between">
          <p className="label">© {new Date().getFullYear()} J-T Atelier — all rights reserved</p>
          <p className="label">Visa · Mastercard · Amex · Klarna · Apple Pay</p>
          <p className="label">Privacy · Terms · Accessibility</p>
        </div>
      </div>
    </footer>
  );
}
