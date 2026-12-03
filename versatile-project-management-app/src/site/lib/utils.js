function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}
const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50";
const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500";
function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function plural(n, singular, pluralForm) {
  return `${n} ${n === 1 ? singular : pluralForm ?? singular + "s"}`;
}
export {
  cn,
  initials,
  inputCls,
  labelCls,
  plural
};
