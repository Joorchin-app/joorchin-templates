import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { labelOf } from "@/site/prose";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  RowsSkeleton,
} from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

const FAQ_CATEGORIES = [
  "all",
  "general",
  "bookkeeping",
  "tax",
  "advisory",
  "onboarding",
  "fees",
];

export default function Faq() {
  const { lang, pick, formatNumber } = useSite();
  const t = useCopy(lang);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState(null);

  const faqQuery = useEntityList("faq_item", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 60,
  });

  const items = useMemo(() => faqQuery.data ?? [], [faqQuery.data]);

  const counts = useMemo(() => {
    const map = { all: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (!q) return true;
      const hay = [item.questionEn, item.questionFa, item.answerEn, item.answerFa]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, activeCategory, searchQuery]);

  const faqJsonLd = useMemo(() => {
    if (!items.length) return null;
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.slice(0, 12).map((item) => ({
        "@type": "Question",
        name: pick(item, "question"),
        acceptedAnswer: {
          "@type": "Answer",
          text: pick(item, "answer"),
        },
      })),
    };
  }, [items, pick]);

  return (
    <main>
      <SeoHead
        title={t.faqPage.seoTitle}
        description={t.faqPage.seoDesc}
        jsonLd={faqJsonLd}
      />

      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {t.nav.faq}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {t.faqPage.headline}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {t.faqPage.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Category Directory + Interactive Accordion */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left sticky filter rail */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <div>
                <label htmlFor="faq-filter" className="sr-only">
                  {t.faqPage.searchPlaceholder}
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <input
                    id="faq-filter"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.faqPage.searchPlaceholder}
                    className="h-11 w-full rounded-lg border border-input bg-card pe-4 ps-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>
              </div>

              <div
                role="tablist"
                aria-label={t.nav.faq}
                className="flex flex-wrap gap-2 lg:flex-col lg:gap-1"
              >
                {FAQ_CATEGORIES.map((cat) => {
                  const selected = activeCategory === cat;
                  const count = counts[cat] || 0;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-start text-sm font-medium transition-colors",
                        selected
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-subtle hover:text-foreground",
                      )}
                    >
                      <span>{labelOf(t.faqCategories, cat)}</span>
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums",
                          selected ? "opacity-85" : "text-muted-foreground",
                        )}
                      >
                        {formatNumber(count)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Accordion Column */}
            <div className="lg:col-span-8">
              {faqQuery.isLoading ? (
                <RowsSkeleton count={6} />
              ) : faqQuery.isError ? (
                <ErrorNotice error={faqQuery.error} onRetry={faqQuery.refetch} />
              ) : filtered.length === 0 ? (
                <EmptyNotice
                  title={t.states.emptyFaqs}
                  hint={t.states.emptyFaqsHint}
                />
              ) : (
                <div className="divide-y divide-border border-y border-border">
                  {filtered.map((item, idx) => {
                    const key = String(item._id || item.id || idx);
                    const isOpen = openId === key;
                    const panelId = `faq-panel-${key}`;
                    const triggerId = `faq-trigger-${key}`;
                    return (
                      <div key={key}>
                        <h2>
                          <button
                            id={triggerId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenId(isOpen ? null : key)}
                            className="flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-start transition-colors hover:text-primary"
                          >
                            <span className="space-y-1">
                              <span className="block text-xs font-medium text-primary">
                                {labelOf(t.faqCategories, item.category)}
                              </span>
                              <span className="block text-lg font-medium text-foreground">
                                {pick(item, "question")}
                              </span>
                            </span>
                            <ChevronDown
                              className={cn(
                                "mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                                isOpen && "rotate-180",
                              )}
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </button>
                        </h2>
                        {isOpen && (
                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            className="pb-6 text-base leading-relaxed text-muted-foreground"
                          >
                            {pick(item, "answer")}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ConsultationCtaBand
        heading={t.faqPage.stillHaveQuestions}
        body={t.faqPage.stillHaveQuestionsBody}
      />
    </main>
  );
}
