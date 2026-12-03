import {
  SEED_ITEMS,
  SEED_REVIEWS,
  SEED_SECTIONS
} from "@/site/data/menu";
import { MENU_FA, REVIEWS_FA } from "@/site/data/menu.fa";
const withFa = (row) => {
  const fa = MENU_FA[row.slug];
  return {
    ...row,
    ...fa?.name ? { nameFa: fa.name } : {},
    ...fa?.description ? { descriptionFa: fa.description } : {},
    ...fa?.title ? { titleFa: fa.title } : {},
    ...fa?.blurb ? { blurbFa: fa.blurb } : {}
  };
};
function getMenu(_locale) {
  return SEED_SECTIONS.map((section) => ({
    ...withFa({ ...section, items: [] }),
    items: SEED_ITEMS.filter((i) => i.sectionSlug === section.slug).sort((a, b) => a.sortOrder - b.sortOrder).map((i) => withFa(i))
  }));
}
function getReviews() {
  return SEED_REVIEWS.map((r, i) => ({
    id: i + 1,
    ...r,
    metaFa: REVIEWS_FA[r.author]?.meta ?? r.meta,
    bodyFa: REVIEWS_FA[r.author]?.body ?? r.body
  }));
}
export {
  getMenu,
  getReviews
};
