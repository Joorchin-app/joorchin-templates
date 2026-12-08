/**
 * Danjeh Home content layer.
 *
 * Pages read editorial content through these hooks. When the template runs in
 * a Joorchin-hosted site (VITE_APP_ID present) the hooks list the published
 * rows of the editorial models declared in joorchin/models.json via
 * `@joorchin/client-sdk` (`@/lib/joorchin-sdk`). No bundled sample data is
 * returned when the backend is unavailable or empty.
 */
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { APP_ID, isHosted, listPublished } from "@/lib/joorchin-sdk";
import { studioFromBundle, useContactBundle } from "@/site/contact";

const ALL_FILTER = { slug: "all", label: { fa: "همه", en: "All" } };

/** Normalise a DB row onto the shape the pages already render. */
function toItem(row) {
  const { _id, slug, ...rest } = row || {};
  return { ...rest, id: slug || _id };
}

/**
 * List published rows of `model` from the Joorchin backend.
 * The API only accepts _id / created_at / updated_at for `sort`, so rows are
 * fetched ordered by `-updated_at` and sorted client-side by `sortOrder`.
 * Returns an empty list when not hosted, loading, failing, or empty in DB.
 */
function useCollection(model) {
  const query = useQuery({
    queryKey: ["joorchin", "sdk", APP_ID, "entities", model, "published"],
    queryFn: () => listPublished(model),
    enabled: isHosted,
    staleTime: 30_000,
  });
  const rows = Array.isArray(query.data) ? query.data : [];
  if (!isHosted || !rows.length) {
    return { items: [], fromDb: false, isLoading: isHosted && query.isLoading };
  }
  const items = rows
    .map(toItem)
    .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
  return { items, fromDb: true, isLoading: false };
}

export const useProjects = () => useCollection("project");
export const useCurtains = () => useCollection("curtain");
export const useServices = () => useCollection("service");
export const useTeam = () => useCollection("team_member");
export const useTimeline = () => useCollection("timeline_step");
export const useInstagramPosts = () => useCollection("instagram_post");
export const useFabrics = () => useCollection("fabric");

/** Filters always start with the "all" entry, followed by DB categories. */
function useFilters(model) {
  const { items, fromDb } = useCollection(model);
  if (!fromDb) return [ALL_FILTER];
  return [ALL_FILTER, ...items.filter((x) => x.label).map((x) => ({ slug: x.id, label: x.label }))];
}
export const useProjectFilters = () => useFilters("project_category");
export const useCurtainFilters = () => useFilters("curtain_collection");

/** Studio contact channels, mapped from the `contact-info` plugin bundle. */
export function useStudio() {
  const { data } = useContactBundle();
  return useMemo(() => studioFromBundle(data), [data]);
}
