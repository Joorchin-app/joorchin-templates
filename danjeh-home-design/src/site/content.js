/**
 * Danjeh Home content layer.
 *
 * Pages read editorial content through these hooks. When the template runs in
 * a Joorchin-hosted site (VITE_APP_ID present) the hooks list the published
 * rows of the editorial models declared in joorchin/models.json — so studio
 * administrators manage projects, curtains, team, Instagram links and contact
 * details from the Joorchin data panel. While a model has no published rows
 * (or outside Joorchin) the hooks return the built-in sample catalog from
 * src/site/data.js, so the site is never empty.
 */
import { useEntityList } from "@/api/hooks";
import {
  CURTAINS,
  CURTAIN_FILTERS,
  FABRICS,
  INSTAGRAM_POSTS,
  PROJECTS,
  PROJECT_FILTERS,
  SERVICES,
  STUDIO,
  TEAM,
  TIMELINE,
} from "@/site/data";

const HOSTED = Boolean(import.meta.env.VITE_APP_ID);
// sort uses the API's field/-field syntax and only accepts _id / created_at /
// updated_at, so rows are fetched ordered by update time and re-ordered
// client-side by their sortOrder property below.
const LIST = { filter: { published: true }, sort: "-updated_at", limit: 100 };

/** Normalise a DB row onto the shape the pages already render. */
function toItem(row) {
  const { _id, slug, ...rest } = row || {};
  return { ...rest, id: slug || _id };
}

/**
 * List published rows of `model`, falling back to `fallback` when the site is
 * not hosted, the request fails, or the studio has not published rows yet.
 */
function useCollection(model, fallback) {
  const query = useEntityList(model, LIST, { enabled: HOSTED });
  const rows = Array.isArray(query.data) ? query.data : [];
  if (!HOSTED || !rows.length) return { items: fallback, fromDb: false, isLoading: HOSTED && query.isLoading };
  const items = rows
    .map(toItem)
    .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
  return { items, fromDb: true, isLoading: false };
}

export const useProjects = () => useCollection("project", PROJECTS);
export const useCurtains = () => useCollection("curtain", CURTAINS);
export const useServices = () => useCollection("service", SERVICES);
export const useTeam = () => useCollection("team_member", TEAM);
export const useTimeline = () => useCollection("timeline_step", TIMELINE);
export const useInstagramPosts = () => useCollection("instagram_post", INSTAGRAM_POSTS);
export const useFabrics = () => useCollection("fabric", FABRICS);

/** Filters always start with the "all" entry, then DB/sample categories. */
function useFilters(model, fallback) {
  const { items, fromDb } = useCollection(model, fallback);
  if (!fromDb) return fallback;
  return [fallback[0], ...items.filter((x) => x.label).map((x) => ({ slug: x.id, label: x.label }))];
}
export const useProjectFilters = () => useFilters("project_category", PROJECT_FILTERS);
export const useCurtainFilters = () => useFilters("curtain_collection", CURTAIN_FILTERS);

/** Studio contact information: first published studio_settings row over defaults. */
export function useStudio() {
  const query = useEntityList("studio_settings", { filter: { published: true }, limit: 1 }, { enabled: HOSTED });
  const row = HOSTED && Array.isArray(query.data) ? query.data[0] : null;
  if (!row) return STUDIO;
  const merged = { ...STUDIO };
  for (const [key, value] of Object.entries(row)) {
    if (value !== null && value !== undefined && value !== "" && key in STUDIO) merged[key] = value;
  }
  if (row.phone) merged.phoneIsSample = false;
  if (row.instagramUrl) {
    const handle = String(row.instagramUrl).replace(/\/+$/, "").split("/").pop();
    if (handle) merged.instagramHandle = handle;
  }
  return merged;
}
