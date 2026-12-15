import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "لوتکا · پیشخوان تازه",
    short_name: "لوتکا",
    description:
      "پیشخوان آنلاین گوشت، مرغ و ماهی تازه در لاهیجان",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#0f3b33",
    lang: "fa",
    dir: "rtl",
    icons: [{ src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
