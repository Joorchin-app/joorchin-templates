/**
 * Danjeh Home content layer.
 *
 * Pages read editorial content through these hooks. When the template runs in
 * a Joorchin-hosted site (app id present) the hooks list the published rows of
 * the editorial models declared in joorchin/models.json via the delivered SDK
 * (`@/api/hooks`). No bundled sample data is returned when the backend is
 * unavailable or empty.
 */
import { useMemo } from "react";
import { useEntityList } from "@/api/hooks";
import { isHosted } from "@/lib/joorchin-sdk";
import { studioFromBundle, useContactBundle } from "@/site/contact";

const ALL_FILTER = { slug: "all", label: { fa: "همه", en: "All" } };

/** Shared list params: only published rows, newest first (paged client-side by sortOrder). */
const PUBLISHED = { filter: { published: true }, sort: "-updated_at", limit: 100 };

/** Normalise a DB row onto the shape the pages already render. */
function toItem(row) {
  const { _id, slug, ...rest } = row || {};
  return { ...rest, id: slug || _id };
}

/**
 * Shape one `useEntityList` result into the `{ items, fromDb, isLoading }`
 * the pages already render. Empty/failed/unhosted reads keep the page on its
 * neutral empty state instead of inventing content.
 */
function useCollection(query) {
  const rows = Array.isArray(query.data) ? query.data : [];
  if (!isHosted || !rows.length) {
    return { items: [], fromDb: false, isLoading: isHosted && query.isLoading };
  }
  const items = rows
    .map(toItem)
    .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
  return { items, fromDb: true, isLoading: false };
}

export const useProjects = () => useCollection(useEntityList("project", PUBLISHED, { enabled: isHosted }));
export const useCurtains = () => useCollection(useEntityList("curtain", PUBLISHED, { enabled: isHosted }));
export const useServices = () => useCollection(useEntityList("service", PUBLISHED, { enabled: isHosted }));
export const useTeam = () => useCollection(useEntityList("team_member", PUBLISHED, { enabled: isHosted }));
export const useTimeline = () => useCollection(useEntityList("timeline_step", PUBLISHED, { enabled: isHosted }));
export const useInstagramPosts = () => useCollection(useEntityList("instagram_post", PUBLISHED, { enabled: isHosted }));
export const useFabrics = () => useCollection(useEntityList("fabric", PUBLISHED, { enabled: isHosted }));

/** Filters always start with the "all" entry, followed by DB categories. */
function useFilters(query) {
  const { items, fromDb } = useCollection(query);
  if (!fromDb) return [ALL_FILTER];
  return [ALL_FILTER, ...items.filter((x) => x.label).map((x) => ({ slug: x.id, label: x.label }))];
}
export const useProjectFilters = () => useFilters(useEntityList("project_category", PUBLISHED, { enabled: isHosted }));
export const useCurtainFilters = () => useFilters(useEntityList("curtain_collection", PUBLISHED, { enabled: isHosted }));

/** Studio contact channels, mapped from the `contact-info` plugin bundle. */
export function useStudio() {
  const { data } = useContactBundle();
  return useMemo(() => studioFromBundle(data), [data]);
}
