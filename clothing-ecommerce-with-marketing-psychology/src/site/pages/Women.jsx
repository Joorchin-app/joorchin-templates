import { image as managedImage } from "@/lib/images";
import GenderLanding from "@/site/components/GenderLanding";
function WomenPage() {
  return <GenderLanding
    config={{
      gender: "women",
      index: "02 \u2014 Women",
      eyebrow: "Wardrobe 02 \u2014 Women",
      headline: <>
            Bias cuts, high waists,
            <br />
            <em className="italic">cashmere</em> that layers.
          </>,
      intro: "Silk cut on the true bias from 19-momme sandwashed fabric, trousers drafted from our tailor's own block across sixty fit sessions, and cardigans in two-ply Grade-A cashmere. Everything is cut to move.",
      hero: managedImage("images_p_slip_dress_jpg"),
      heroPos: "object-top",
      categories: [
        { label: "Dresses", category: "dresses", img: managedImage("images_p_slip_dress_jpg") },
        { label: "Tailoring", category: "tailoring", img: managedImage("images_p_trouser_jpg") },
        { label: "Knitwear", category: "knitwear", img: managedImage("images_p_cardigan_jpg") }
      ],
      quote: "Bias cutting wastes a third of the cloth. We accept that, because nothing else falls like it.",
      quoteBy: "Atelier note \u2014 Seraphine Slip Dress, Atelier Line",
      notes: [
        ["Fit", "Between sizes, take the smaller in silk"],
        ["Alter", "Free hemming on every trouser, always"],
        ["Care", "Hand wash cold, line dry in shade"]
      ]
    }}
  />;
}
export {
  WomenPage
};
