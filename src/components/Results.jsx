import { useRef, useState } from "react";
import { ChevronsLeftRight, Quote } from "lucide-react";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";
import { STORIES } from "@/content/gym.js";
import { Button, Container, SectionHeading } from "./ui.jsx";

function BeforeAfter({ story, label }) {
  const { t, num } = useCopy();
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const ref = useRef(null);
  const dragging = useRef(false);

  const update = (clientX) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };

  const onKey = (e) => {
    const step = e.shiftKey ? 10 : 4;
    const moves = { ArrowLeft: (p) => p - step, ArrowRight: (p) => p + step, Home: () => 0, End: () => 100 };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    setTouched(true);
    setPos((p) => Math.min(100, Math.max(0, move(p))));
  };

  return (
    <div className="relative isolate">
      <div aria-hidden className="absolute -inset-3 -z-10 -skew-y-3 border border-blaze/30 bg-blaze/[0.06]" />
      <div
        ref={ref}
        className="relative aspect-[53/60] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden border border-white/10 bg-ink-800"
        onPointerDown={(e) => {
          dragging.current = true;
          setTouched(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          update(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && update(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <img src={image(story.after)} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        <img
          src={image(story.before)}
          alt={t("results.before")}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />

        <span className={cn("absolute left-4 top-4 -skew-x-12 bg-black/75 px-3 py-1 font-cond text-xs font-extrabold uppercase tracking-[0.2em] backdrop-blur transition-opacity", pos < 20 && "opacity-0")}>
          <span className="inline-block skew-x-12">{t("results.before")}</span>
        </span>
        <span className={cn("absolute right-4 top-4 -skew-x-12 bg-volt px-3 py-1 font-cond text-xs font-extrabold uppercase tracking-[0.2em] text-black transition-opacity", pos > 80 && "opacity-0")}>
          <span className="inline-block skew-x-12">{t("results.after", { duration: t(`results.stories.${story.id}.duration`) })}</span>
        </span>

        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-volt shadow-[0_0_18px_rgba(204,255,0,0.9)]" />
          <div
            role="slider"
            tabIndex={0}
            aria-label={t("results.sliderLabel", { name: label })}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={t("results.sliderValue", { n: num(Math.round(pos)) })}
            onKeyDown={onKey}
            className="pointer-events-auto absolute top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-ink-950 bg-volt text-black shadow-[0_0_30px_rgba(204,255,0,0.5)]"
          >
            {!touched && <span className="absolute -inset-1 animate-ping rounded-full bg-volt/40" />}
            <ChevronsLeftRight className="relative size-6" strokeWidth={2.5} aria-hidden />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/85 to-transparent p-4 pt-16">
          <span className="font-display text-2xl uppercase leading-none">{label}</span>
          <span className="font-cond text-xs font-bold uppercase tracking-[0.18em] text-white/60">{t("results.drag")}</span>
        </div>
      </div>
    </div>
  );
}

export default function Results({ onBookClass }) {
  const [active, setActive] = useState(0);
  const { t, digits } = useCopy();
  const story = STORIES[active];
  const copy = `results.stories.${story.id}`;
  const name = t(`${copy}.name`);

  return (
    <section id="results" className="relative overflow-hidden bg-ink-900 pb-24 pt-20 sm:pt-24 lg:pb-32">
      <div aria-hidden className="pointer-events-none absolute -start-40 top-1/3 size-[520px] rounded-full bg-blaze/10 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute -end-40 bottom-0 size-[420px] rounded-full bg-volt/[0.06] blur-[120px]" />

      <Container className="relative">
        <SectionHeading
          index={t("results.index")}
          eyebrow={t("results.eyebrow")}
          bgWord={t("results.bgWord")}
          title={
            <>
              {t("results.titleA")} <span className="text-blaze">{t("results.titleB")}</span>
            </>
          }
          description={t("results.desc")}
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <BeforeAfter key={story.id} story={story} label={name} />
          </div>

          <div className="lg:col-span-7">
            <div role="group" aria-label={t("results.pick")} className="grid grid-cols-3 gap-2 sm:gap-3">
              {STORIES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group flex flex-col items-start gap-2 border p-2 text-start transition-colors sm:flex-row sm:items-center sm:gap-3 sm:p-2.5",
                    i === active ? "border-blaze bg-blaze/10" : "border-white/10 hover:border-white/30",
                  )}
                >
                  <img
                    src={image(s.after)}
                    alt=""
                    className={cn("size-11 shrink-0 object-cover object-[50%_8%] transition sm:size-12", i !== active && "opacity-70 grayscale group-hover:opacity-100")}
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-display text-base uppercase leading-none sm:text-lg">{t(`results.stories.${s.id}.name`)}</span>
                    <span className={cn("mt-1 block truncate font-cond text-[11px] font-bold uppercase tracking-[0.14em] sm:text-xs", i === active ? "text-blaze" : "text-white/45")}>
                      {t(`results.stories.${s.id}.stats.0.value`)} · {t(`results.stories.${s.id}.duration`)}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <div key={story.id} className="animate-rise">
              <p className="mt-9 font-cond text-sm font-bold uppercase tracking-[0.24em] text-volt">
                {t(`${copy}.program`)} · {t(`${copy}.duration`)}
              </p>
              <h3 className="mt-3 font-display text-4xl uppercase leading-[0.95] sm:text-5xl">{t(`${copy}.headline`)}</h3>

              <dl className="mt-8 grid grid-cols-3 border-y border-white/10">
                {t(`${copy}.stats`).map((st, i) => (
                  <div key={st.label} className={cn("flex flex-col-reverse py-5", i > 0 && "border-s border-white/10 ps-4 sm:ps-6")}>
                    <dt className="mt-2 font-cond text-xs font-bold uppercase tracking-[0.18em] text-white/45">{st.label}</dt>
                    <dd className={cn("font-display text-4xl leading-none sm:text-5xl", i === 0 ? "text-blaze" : "text-white")}>{st.value}</dd>
                  </div>
                ))}
              </dl>

              <blockquote className="relative mt-8">
                <Quote className="absolute -top-1 start-0 size-9 text-blaze/40" aria-hidden />
                <p className="ps-12 text-lg italic leading-relaxed text-white/80 sm:text-xl">“{t(`${copy}.quote`)}”</p>
                <footer className="mt-4 ps-12 font-cond text-sm font-bold uppercase tracking-[0.18em] text-white/50">
                  {t("results.byline", { name, age: digits(story.age), year: digits(story.since) })}
                </footer>
              </blockquote>

              <div className="mt-9 flex flex-wrap items-center gap-5 sm:ps-12">
                <Button arrow onClick={() => onBookClass(story.classId)}>
                  {t("results.start")}
                </Button>
                <span className="text-sm text-white/45">{t("results.disclaimer")}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
