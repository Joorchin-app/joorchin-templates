import GenderLanding from "@/components/GenderLanding";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Men — outerwear, knitwear & shirting",
  description:
    "Double-face wool overcoats, 18.5-micron merino and washed linen shirting for men. Free shipping over $250, 30-day free returns.",
};

export default function MenPage() {
  return (
    <GenderLanding
      config={{
        gender: "men",
        index: "01 — Men",
        eyebrow: "Wardrobe 01 — Men",
        headline: (
          <>
            Coats with <em className="italic">weight</em>,
            <br />
            knits with nothing to prove.
          </>
        ),
        intro:
          "Nine pieces that cover a year: a 640-gram overcoat with no lining, merino knitted at 12 gauge in Scottish border water, and linen washed twice before it reaches you. Nothing here needs babying.",
        hero: "/images/p-overcoat-3.jpg",
        heroPos: "object-[55%_center]",
        categories: [
          { label: "Outerwear", category: "outerwear", img: "/images/p-overcoat-1.jpg" },
          { label: "Knitwear", category: "knitwear", img: "/images/p-merino-crew.jpg" },
          { label: "Shirting", category: "shirting", img: "/images/p-linen-shirt.jpg" },
        ],
        quote:
          "We removed the lining entirely so the coat would drape like a shirt and age like one too.",
        quoteBy: "Atelier note — Ashgrove Overcoat, Autumn Index No. 04",
        notes: [
          ["Runs", "Cut in runs of 120, never restocked twice"],
          ["Fit", "Free hemming and alterations for a year"],
          ["Care", "Repairs for the life of the garment"],
        ],
      }}
    />
  );
}
