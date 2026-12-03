const COLORS = {
  slate: {
    dot: "bg-slate-400",
    solid: "bg-slate-500 text-white",
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
    soft: "bg-slate-100",
    text: "text-slate-600",
    topBorder: "border-t-slate-400",
    swatch: "bg-slate-400"
  },
  red: {
    dot: "bg-red-500",
    solid: "bg-red-500 text-white",
    badge: "bg-red-50 text-red-700 ring-red-200",
    soft: "bg-red-50",
    text: "text-red-600",
    topBorder: "border-t-red-400",
    swatch: "bg-red-500"
  },
  orange: {
    dot: "bg-orange-500",
    solid: "bg-orange-500 text-white",
    badge: "bg-orange-50 text-orange-700 ring-orange-200",
    soft: "bg-orange-50",
    text: "text-orange-600",
    topBorder: "border-t-orange-400",
    swatch: "bg-orange-500"
  },
  amber: {
    dot: "bg-amber-500",
    solid: "bg-amber-500 text-white",
    badge: "bg-amber-50 text-amber-800 ring-amber-200",
    soft: "bg-amber-50",
    text: "text-amber-600",
    topBorder: "border-t-amber-400",
    swatch: "bg-amber-500"
  },
  green: {
    dot: "bg-emerald-500",
    solid: "bg-emerald-500 text-white",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    soft: "bg-emerald-50",
    text: "text-emerald-600",
    topBorder: "border-t-emerald-400",
    swatch: "bg-emerald-500"
  },
  teal: {
    dot: "bg-teal-500",
    solid: "bg-teal-500 text-white",
    badge: "bg-teal-50 text-teal-700 ring-teal-200",
    soft: "bg-teal-50",
    text: "text-teal-600",
    topBorder: "border-t-teal-400",
    swatch: "bg-teal-500"
  },
  blue: {
    dot: "bg-blue-500",
    solid: "bg-blue-500 text-white",
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    soft: "bg-blue-50",
    text: "text-blue-600",
    topBorder: "border-t-blue-400",
    swatch: "bg-blue-500"
  },
  indigo: {
    dot: "bg-indigo-500",
    solid: "bg-indigo-500 text-white",
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    soft: "bg-indigo-50",
    text: "text-indigo-600",
    topBorder: "border-t-indigo-400",
    swatch: "bg-indigo-500"
  },
  violet: {
    dot: "bg-violet-500",
    solid: "bg-violet-500 text-white",
    badge: "bg-violet-50 text-violet-700 ring-violet-200",
    soft: "bg-violet-50",
    text: "text-violet-600",
    topBorder: "border-t-violet-400",
    swatch: "bg-violet-500"
  },
  pink: {
    dot: "bg-pink-500",
    solid: "bg-pink-500 text-white",
    badge: "bg-pink-50 text-pink-700 ring-pink-200",
    soft: "bg-pink-50",
    text: "text-pink-600",
    topBorder: "border-t-pink-400",
    swatch: "bg-pink-500"
  }
};
const COLOR_KEYS = Object.keys(COLORS);
function color(key) {
  return COLORS[key ?? ""] ?? COLORS.slate;
}
const PROJECT_ICONS = [
  "\u{1F4C1}",
  "\u{1F680}",
  "\u{1F3AF}",
  "\u{1F4A1}",
  "\u{1F4E3}",
  "\u{1F3A8}",
  "\u{1F3D7}\uFE0F",
  "\u{1F389}",
  "\u{1F91D}",
  "\u{1F465}",
  "\u{1F4C8}",
  "\u{1F6E0}\uFE0F",
  "\u{1F4E6}",
  "\u{1F9EA}",
  "\u{1F4DA}",
  "\u{1F331}",
  "\u{1F6D2}",
  "\u2708\uFE0F",
  "\u{1F3E0}",
  "\u26A1"
];
export {
  COLORS,
  COLOR_KEYS,
  PROJECT_ICONS,
  color
};
