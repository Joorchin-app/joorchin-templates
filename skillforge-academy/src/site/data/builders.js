import { bi } from "@/site/lib/i18n";
function lesson(type, en, fa, minutes, free = false) {
  return { title: bi(en, fa), type, minutes, ...free ? { free: true } : {} };
}
const lv = (en, fa, minutes, free = false) => lesson("video", en, fa, minutes, free);
const lr = (en, fa, minutes) => lesson("reading", en, fa, minutes);
const lq = (en, fa, minutes) => lesson("quiz", en, fa, minutes);
const lp = (en, fa, minutes) => lesson("project", en, fa, minutes);
const ll = (en, fa, minutes) => lesson("live", en, fa, minutes);
const mod = (en, fa, summaryEn, summaryFa, lessons) => ({
  title: bi(en, fa),
  summary: bi(summaryEn, summaryFa),
  lessons
});
const review = (nameEn, nameFa, roleEn, roleFa, rating, dateEn, dateFa, textEn, textFa) => ({
  name: bi(nameEn, nameFa),
  role: bi(roleEn, roleFa),
  rating,
  date: bi(dateEn, dateFa),
  text: bi(textEn, textFa)
});
const list = (pairs) => pairs.map(([en, fa]) => bi(en, fa));
export {
  list,
  ll,
  lp,
  lq,
  lr,
  lv,
  mod,
  review
};
