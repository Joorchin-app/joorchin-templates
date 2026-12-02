import { useState } from "react";
import { STORIES, type Story } from "@/data/content";
import { cn } from "@/utils/cn";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

type View = "before" | "both" | "after";
type Zoom = Exclude<View, "both">;

const VIEWS: { id: View; label: string }[] = [
  { id: "before", label: "Before" },
  { id: "both", label: "Side by side" },
  { id: "after", label: "After" },
];

// Zoom targets: each subject stands a quarter of the way in, head near the top
const ZOOM_ORIGIN: Record<Zoom, string> = {
  before: "-6% 8%",
  after: "106% 8%",
};

const PROOF = [
  { value: "2,400+", label: "Members coached" },
  { value: "94%", label: "Still here after a year" },
  { value: "4.9", label: "Average Google rating" },
];

export function Stories() {
  return (
    <section id="stories" className="relative bg-ink py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="05 · Transformations"
            title={
              <>
                Real people.
                <br />
                <span className="text-stroke-lime">Real results.</span>
              </>
            }
            description="No filters, no fast-forwards. Every member below trained on the plans you see on this page. Results vary. Showing up doesn't."
          />
          <Reveal delay={150} className="grid shrink-0 grid-cols-3 gap-6 border-l border-bone/15 pl-6 sm:gap-10">
            {PROOF.map((item) => (
              <div key={item.label}>
                <div className="display tabular text-4xl text-bone md:text-5xl">{item.value}</div>
                <div className="mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-mist">{item.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {STORIES.map((story, index) => (
            <StoryCard key={story.id} story={story} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryCard({ story, index }: { story: Story; index: number }) {
  const [view, setView] = useState<View>("both");
  const zoomed = view !== "both";

  return (
    <Reveal delay={index * 120} className="h-full">
      <article className="flex h-full flex-col border border-bone/10 bg-ink-800 transition-colors duration-300 hover:border-lime/60">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink-700">
          <img
            src={story.image}
            alt={`${story.name}, before joining PulseFit and ${story.months} months after`}
            className={cn(
              "h-full w-full object-cover object-[center_20%] transition-transform duration-500 ease-out",
              zoomed && "scale-[1.9]"
            )}
            style={{ transformOrigin: view === "both" ? "center" : ZOOM_ORIGIN[view] }}
          />
          {/* Tags sit at the feet, never over a face */}
          <span
            className={cn(
              "pointer-events-none absolute bottom-3 left-3 border border-bone/30 bg-ink/85 px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-bone/90 transition-opacity duration-300",
              zoomed && "opacity-0"
            )}
          >
            Before
          </span>
          <span
            className={cn(
              "pointer-events-none absolute bottom-3 right-3 bg-lime px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-ink transition-opacity duration-300",
              zoomed && "opacity-0"
            )}
          >
            After
          </span>
        </div>

        <div className="border-b border-bone/10 p-4">
          <div className="inline-flex border border-bone/15 p-0.5" role="group" aria-label="Compare the photos">
            {VIEWS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setView(option.id)}
                aria-pressed={view === option.id}
                className={cn(
                  "cursor-pointer whitespace-nowrap px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-200",
                  view === option.id ? "bg-lime text-ink" : "text-bone/70 hover:text-bone"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="display text-4xl text-bone">
                {story.name}, {story.age}
              </h3>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-lime">{story.program}</p>
            </div>
            <div className="shrink-0 text-right">
              <div className="display text-4xl leading-none text-neon">{story.months}</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-mist">months</div>
            </div>
          </div>

          <blockquote className="mt-5 flex-1 border-l-2 border-neon pl-4 leading-relaxed text-bone/85">“{story.quote}”</blockquote>

          <ul className="mt-6 grid grid-cols-3 gap-px border border-bone/10 bg-bone/10">
            {story.stats.map((stat) => (
              <li key={stat.label} className="flex flex-col-reverse bg-ink-800 p-3">
                <span className="mt-1.5 text-xs leading-snug text-mist">{stat.label}</span>
                <span className="display tabular text-2xl text-lime">{stat.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}
