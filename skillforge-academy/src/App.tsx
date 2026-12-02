import { useEffect } from "react";
import { consumePendingSection, ParamsProvider, scrollToId, useRoute, type Route } from "@/lib/router";
import { fmt, I18nProvider, tl, useT } from "@/lib/i18n";
import { matchPage } from "@/lib/page-routes";
import { StoreProvider } from "@/lib/store";
import { getCourse } from "@/data/courses";
import { getPath } from "@/data/paths";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toasts } from "@/components/Toasts";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { NotFoundPage } from "@/components/NotFoundPage";

/** Page titles are derived from the route, in the active language. */
function useTitle(route: Route): string {
  const { t, l } = useT();
  const [root, sub] = route.segments;
  if (root === "course") {
    const course = sub ? getCourse(sub) : undefined;
    return course ? fmt(t("titles.course"), { title: l(course.title) }) : t("titles.courseMissing");
  }
  if (root === "paths") {
    const path = sub ? getPath(sub) : undefined;
    return path ? fmt(t("titles.path"), { name: l(path.name) }) : t("titles.pathMissing");
  }
  if (root === "dashboard") return t("titles.dashboard");
  if (root === "courses") return t("titles.catalog");
  if (!root) return t("titles.home");
  return t("titles.notFound");
}

function Shell() {
  const route = useRoute();
  const page = matchPage(route.path);
  const title = useTitle(route);
  const Page = page?.Component;

  // Language change: only the title changes; the scroll position is kept.
  useEffect(() => {
    document.title = title;
  }, [title]);

  // Navigation: start at the top, or at the homepage section that was requested.
  useEffect(() => {
    const section = consumePendingSection();
    if (section) {
      const id = window.setTimeout(() => scrollToId(section), 80);
      return () => window.clearTimeout(id);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route.path]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar route={route} />
      <main className="flex-1">
        <ErrorBoundary key={route.path}>
          {Page ? (
            <ParamsProvider value={page.params}>
              <Page />
            </ParamsProvider>
          ) : (
            <NotFoundPage />
          )}
        </ErrorBoundary>
      </main>
      <Footer />
      <Toasts />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary fallbackTitle={tl("error.fallbackTitle")}>
      <I18nProvider>
        <StoreProvider>
          <Shell />
        </StoreProvider>
      </I18nProvider>
    </ErrorBoundary>
  );
}
