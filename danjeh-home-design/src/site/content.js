/**
 * Danjeh Home content layer.
 *
 * Pages read editorial content through these hooks. When the template runs in
 * a Joorchin-hosted site (VITE_APP_ID present) the hooks list the published
 * rows of the editorial models declared in joorchin/models.json — so studio
 * administrators manage projects, curtains, team, Instagram links and contact
 * details from the Joorchin data panel. While a model has no published rows
 * (or outside Joorchin) the hooks return the built-in sample catalog from
 * src/site/data.js, so the site is never empty. Contact channels are the
 * exception: they come from the `contact-info` plugin (see src/site/contact.js)
 * and start empty everywhere.
 *
 * Reads go through `@joorchin/client-sdk` via the seam in `@/lib/joorchin-sdk`:
 * published rows are filtered and ordered by the backend (`q`, `sort=sortOrder`)
 * instead of being fetched newest-first and re-sorted in the browser.
 */
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { APP_ID, isHosted, listPublished } from "@/lib/joorchin-sdk";
import { studioFromBundle, useContactBundle } from "@/site/contact";
import {
  CURTAINS,
  CURTAIN_FILTERS,
  FABRICS,
  INSTAGRAM_POSTS,
  PROJECTS,
  PROJECT_FILTERS,
  SERVICES,
  TEAM,
  TIMELINE,
} from "@/site/data";

const HOSTED = Boolean(import.meta.env.VITE_APP_ID);

/** Normalise a DB row onto the shape the pages already render. */
function toItem(row) {
  const { _id, slug, ...rest } = row || {};
  return { ...rest, id: slug || _id };
}

/**
 * List published rows of `model`, falling back to `fallback` when the site is
 * not hosted, the request fails, or the studio has not published rows yet.
 *
 * The backend does the filtering and the ordering: only published rows come
 * back and `sortOrder` is applied server-side, so pagination and display order
 * agree (see docs/research/CLIENT_SDK_REFERENCE.md). Rows are not re-sorted
 * here — the server contract owns that.
 */
function useCollection(model, fallback) {
  const query = useQuery({
    queryKey: ["joorchin", "sdk", APP_ID, "entities", model, "published"],
    queryFn: () => listPublished(model),
    enabled: isHosted,
    staleTime: 30_000,
  });
  const rows = Array.isArray(query.data) ? query.data : [];
  if (!isHosted || !rows.length) return { items: fallback, fromDb: false, isLoading: isHosted && query.isLoading };
  return { items: rows.map(toItem), fromDb: true, isLoading: false };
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

/** Studio contact channels, mapped from the `contact-info` plugin bundle. */
export function useStudio() {
  const { data } = useContactBundle();
  return useMemo(() => studioFromBundle(data), [data]);
}
