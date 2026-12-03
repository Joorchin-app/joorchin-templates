import { image as managedImage } from "@/lib/images";
import GenderLanding from "@/site/components/GenderLanding";
function MenPage() {
  return <GenderLanding
    config={{
      gender: "men",
      index: "01 \u2014 Men",
      eyebrow: "Wardrobe 01 \u2014 Men",
      headline: <>
            Coats with <em className="italic">weight</em>,
            <br />
            knits with nothing to prove.
          </>,
      intro: "Nine pieces that cover a year: a 640-gram overcoat with no lining, merino knitted at 12 gauge in Scottish border water, and linen washed twice before it reaches you. Nothing here needs babying.",
      hero: managedImage("images_p_overcoat_3_jpg"),
      heroPos: "object-[55%_center]",
      categories: [
        { label: "Outerwear", category: "outerwear", img: managedImage("images_p_overcoat_1_jpg") },
        { label: "Knitwear", category: "knitwear", img: managedImage("images_p_merino_crew_jpg") },
        { label: "Shirting", category: "shirting", img: managedImage("images_p_linen_shirt_jpg") }
      ],
      quote: "We removed the lining entirely so the coat would drape like a shirt and age like one too.",
      quoteBy: "Atelier note \u2014 Ashgrove Overcoat, Autumn Index No. 04",
      notes: [
        ["Runs", "Cut in runs of 120, never restocked twice"],
        ["Fit", "Free hemming and alterations for a year"],
        ["Care", "Repairs for the life of the garment"]
      ]
    }}
  />;
}
export {
  MenPage
};
