import { image as managedImage } from "@/lib/images";
import { asset } from "@/site/lib/joorchin";
const FA = ["\u06F0", "\u06F1", "\u06F2", "\u06F3", "\u06F4", "\u06F5", "\u06F6", "\u06F7", "\u06F8", "\u06F9"];
function fa(value) {
  return String(value).replace(/\d/g, (d) => FA[Number(d)]);
}
function faNum(value) {
  return fa(Math.round(value).toLocaleString("en-US"));
}
function toman(value) {
  return `${faNum(value)} \u062A\u0648\u0645\u0627\u0646`;
}
function priceTag(value) {
  return faNum(value);
}
function faRating(v) {
  return fa((v / 10).toFixed(1)).replace(".", "\u066B");
}
function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}
function img(src, fallback = managedImage("images_hero_catch_jpg")) {
  if (!src) return asset(fallback);
  return asset(src);
}
export {
  clamp,
  fa,
  faNum,
  faRating,
  img,
  priceTag,
  toman
};
