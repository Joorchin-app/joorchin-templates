import {
  SEED_ITEMS,
  SEED_REVIEWS,
  SEED_SECTIONS,
  localizeItem
} from "@/site/data/menu";
function getMenu(locale) {
  return SEED_SECTIONS.map((section) => ({
    slug: section.slug,
    title: locale === "fa" ? section.titleFa : section.title,
    blurb: locale === "fa" ? section.blurbFa : section.blurb,
    sortOrder: section.sortOrder,
    items: SEED_ITEMS.filter((i) => i.section === section.slug).map((i, index) => ({
      id: index + 1,
      slug: i.slug,
      sectionSlug: i.section,
      ...localizeItem(i, locale),
      priceCents: i.priceCents,
      tags: i.tags ?? [],
      signature: i.signature ?? false,
      available: true,
      sortOrder: index
    }))
  }));
}
function getReviews(locale) {
  return SEED_REVIEWS.map((r, i) => ({
    id: i + 1,
    author: locale === "fa" ? r.authorFa || r.author : r.author,
    meta: locale === "fa" ? r.metaFa || r.meta : r.meta,
    rating: r.rating,
    body: locale === "fa" ? r.bodyFa || r.body : r.body,
    source: r.source,
    sortOrder: r.sortOrder
  }));
}
export {
  getMenu,
  getReviews
};
