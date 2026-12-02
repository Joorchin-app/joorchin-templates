import type { ComponentType } from "react";

/**
 * File-based page discovery.
 *
 * Pages live in `src/pages/**` and are mounted by their file name, following the
 * naming rules of the J-T native Joorchin starter's router:
 *
 *   Home.tsx            ->  /
 *   courses/index.tsx   ->  /courses
 *   course/[slug].tsx   ->  /course/:slug
 *   Dashboard.tsx       ->  /dashboard
 *
 * PascalCase becomes kebab-case, `[param]` becomes a URL parameter, and a trailing
 * `Home`/`index` segment is dropped. This sandbox is TypeScript, so the extension is
 * `.tsx`; the starter discovers `.jsx`.
 */

const PAGE_FILE = /^src\/pages\/(.+)\.tsx$/;

function toSegment(raw: string): string {
  const param = /^\[(.+)\]$/.exec(raw);
  if (param) return `:${param[1]}`;
  return raw.replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2").replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[_\s]+/g, "-").toLowerCase();
}

function routePath(key: string): string | null {
  const at = key.indexOf("pages/");
  if (at < 0) return null;
  const match = PAGE_FILE.exec(`src/${key.slice(at)}`);
  if (!match) return null;
  const parts = match[1].split("/").map(toSegment).filter((segment, index, all) => (index === all.length - 1 ? !/^(home|index)$/.test(segment) : true));
  return parts.length ? `/${parts.join("/")}` : "/";
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

interface DiscoveredPage {
  path: string;
  segments: string[];
  paramCount: number;
  Component: ComponentType;
}

const modules = import.meta.glob("/src/pages/**/*.tsx", { eager: true }) as Record<string, { default?: ComponentType }>;

/** Routes with fewer parameters are matched first, so static segments win over `[param]`. */
export const PAGES: DiscoveredPage[] = Object.entries(modules)
  .flatMap(([key, mod]) => {
    const path = routePath(key);
    if (!path || !mod.default) return [];
    const segments = path.split("/").filter(Boolean);
    return [{ path, segments, paramCount: segments.filter((s) => s.startsWith(":")).length, Component: mod.default }];
  })
  .sort((a, b) => a.paramCount - b.paramCount);

export function matchPage(pathname: string): { Component: ComponentType; params: Record<string, string> } | null {
  const parts = pathname.split("/").filter(Boolean);
  for (const page of PAGES) {
    if (page.segments.length !== parts.length) continue;
    const params: Record<string, string> = {};
    const matched = page.segments.every((segment, i) => {
      if (segment.startsWith(":")) {
        params[segment.slice(1)] = safeDecode(parts[i]);
        return true;
      }
      return segment === parts[i];
    });
    if (matched) return { Component: page.Component, params };
  }
  return null;
}
