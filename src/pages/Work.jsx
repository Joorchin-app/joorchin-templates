import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { image } from "@/lib/images";
import Reveal from "@/components/Reveal";
import { AppLink } from "@/components/nav";
import { useLang } from "@/content/i18n";
import { projects, filters, clients } from "@/content/copy";

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Work() {
  const { d, locale } = useLang();
  const location = useLocation();
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);

  const previewRef = useRef(null);
  const imgRef = useRef(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  /* Deep link: /work#lumen opens that case note. */
  useEffect(() => {
    const id = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    if (!id || !projects.some((p) => p.id === id)) return undefined;
    // Deep-link sync: /work#lumen must open that case note on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenId(id);
    const timer = setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: prefersReduced() ? "auto" : "smooth",
          block: "center",
        });
    }, 380);
    return () => clearTimeout(timer);
  }, [location.hash]);

  useEffect(
    () => () => {
      if (pos.current.raf) cancelAnimationFrame(pos.current.raf);
    },
    [],
  );

  const startPreview = (src, event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = previewRef.current;
    const img = imgRef.current;
    if (!el || !img) return;
    img.src = src;
    const p = pos.current;
    p.tx = event.clientX;
    p.ty = event.clientY;
    p.x = event.clientX;
    p.y = event.clientY;
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
    el.classList.add("is-visible");
    if (!p.raf) {
      const loop = () => {
        p.x += (p.tx - p.x) * 0.14;
        p.y += (p.ty - p.y) * 0.14;
        if (previewRef.current) {
          previewRef.current.style.left = `${p.x}px`;
          previewRef.current.style.top = `${p.y}px`;
        }
        p.raf = requestAnimationFrame(loop);
      };
      p.raf = requestAnimationFrame(loop);
    }
  };

  const movePreview = (event) => {
    pos.current.tx = event.clientX;
    pos.current.ty = event.clientY;
  };

  const stopPreview = () => {
    previewRef.current?.classList.remove("is-visible");
    if (pos.current.raf) {
      cancelAnimationFrame(pos.current.raf);
      pos.current.raf = 0;
    }
  };

  const countFor = (key) =>
    key === "all"
      ? projects.length
      : projects.filter((p) => p.filter === key).length;

  return (
    <>
      <section className="page-intro wrap">
        <p className="page-kicker">{d.work.kicker}</p>
        <h1 className="page-title">
          {d.work.titleA}
          <em>{d.work.titleEm}</em>
        </h1>
        <div className="page-intro-row">
          <p>{d.work.intro}</p>
          <div className="page-intro-meta">
            <span>{d.work.meta1}</span>
            <span>{d.work.meta2}</span>
          </div>
        </div>
      </section>

      <section className="wrap" aria-label={d.nav.work}>
        <div className="work-filters" role="group" aria-label={d.work.filters.all}>
          {filters.map((key) => (
            <button
              key={key}
              type="button"
              className={`filter-btn${filter === key ? " is-active" : ""}`}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {d.work.filters[key]}{" "}
              <span className="filter-count">{countFor(key)}</span>
            </button>
          ))}
        </div>

        <div className="work-list">
          {projects.map((p) => {
            const hidden = filter !== "all" && p.filter !== filter;
            const open = openId === p.id;
            return (
              <article
                key={p.id}
                id={p.id}
                className={`work-item${hidden ? " is-hidden" : ""}${open ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="work-row"
                  aria-expanded={open}
                  aria-controls={`panel-${p.id}`}
                  data-cursor="open"
                  onClick={() => setOpenId(open ? null : p.id)}
                  onMouseEnter={(e) => startPreview(image(p.image), e)}
                  onMouseMove={movePreview}
                  onMouseLeave={stopPreview}
                  onFocus={stopPreview}
                >
                  <span className="work-idx">{p.num[locale]}</span>
                  <h2 className="work-name">{p.name}</h2>
                  <span className="work-cat">{p.cat[locale]}</span>
                  <span className="work-year">{p.year[locale]}</span>
                  <span className="work-chevron" aria-hidden="true">
                    +
                  </span>
                </button>
                <div className="work-panel" id={`panel-${p.id}`}>
                  <div className="work-panel-clip">
                    <div className="work-panel-inner">
                      <div className="work-panel-media">
                        <img
                          src={image(p.image)}
                          alt={d.alts.panel(p.name)}
                          loading="lazy"
                        />
                      </div>
                      <div className="work-panel-copy">
                        <p className="work-overview">{p.overview[locale]}</p>
                        <dl className="work-facts">
                          <div>
                            <dt>{d.work.labels.role}</dt>
                            <dd>{p.role[locale]}</dd>
                          </div>
                          <div>
                            <dt>{d.work.labels.timeline}</dt>
                            <dd>{p.timeline[locale]}</dd>
                          </div>
                          <div>
                            <dt>{d.work.labels.outcome}</dt>
                            <dd>
                              <strong>{p.outcome.metric[locale]}</strong>
                              {p.outcome.rest[locale]}
                            </dd>
                          </div>
                        </dl>
                        <AppLink
                          className="link-underline work-panel-cta"
                          to="/contact"
                          label={d.nav.contact}
                        >
                          {d.work.ask} <span className="arr">→</span>
                        </AppLink>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <Reveal className="clients">
          <h2>{d.work.clients}</h2>
          <ul>
            {clients.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* floating hover preview */}
      <div className="work-preview" ref={previewRef} aria-hidden="true">
        <img ref={imgRef} alt="" />
      </div>
    </>
  );
}
