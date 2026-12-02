import GenderLanding from "@/components/GenderLanding";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Women — bias silk, tailoring & cashmere",
  description:
    "Bias-cut silk slips, high-waisted wool tailoring and two-ply cashmere for women. Free shipping over $250, 30-day free returns.",
};

export default function WomenPage() {
  return (
    <GenderLanding
      config={{
        gender: "women",
        index: "02 — Women",
        eyebrow: "Wardrobe 02 — Women",
        headline: (
          <>
            Bias cuts, high waists,
            <br />
            <em className="italic">cashmere</em> that layers.
          </>
        ),
        intro:
          "Silk cut on the true bias from 19-momme sandwashed fabric, trousers drafted from our tailor's own block across sixty fit sessions, and cardigans in two-ply Grade-A cashmere. Everything is cut to move.",
        hero: "/images/p-slip-dress.jpg",
        heroPos: "object-top",
        categories: [
          { label: "Dresses", category: "dresses", img: "/images/p-slip-dress.jpg" },
          { label: "Tailoring", category: "tailoring", img: "/images/p-trouser.jpg" },
          { label: "Knitwear", category: "knitwear", img: "/images/p-cardigan.jpg" },
        ],
        quote:
          "Bias cutting wastes a third of the cloth. We accept that, because nothing else falls like it.",
        quoteBy: "Atelier note — Seraphine Slip Dress, Atelier Line",
        notes: [
          ["Fit", "Between sizes, take the smaller in silk"],
          ["Alter", "Free hemming on every trouser, always"],
          ["Care", "Hand wash cold, line dry in shade"],
        ],
      }}
    />
  );
}
