import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Play, Power, RotateCcw } from "lucide-react";
import { image } from "@/lib/images";

const DUST_COUNT = 38;

function createFlickerEvent(now, mode) {
  if (mode === "subtle") {
    return {
      type: "dip",
      start: now,
      duration: 240 + Math.random() * 220,
      depth: 0.45 + Math.random() * 0.25,
    };
  }
  const roll = Math.random();
  if (roll < 0.34) {
    return { type: "power_blink", start: now, duration: 520 + Math.random() * 380 };
  }
  if (roll < 0.72) {
    return { type: "buzz", start: now, duration: 260 + Math.random() * 280 };
  }
  return {
    type: "dip",
    start: now,
    duration: 300 + Math.random() * 260,
    depth: 0.28 + Math.random() * 0.3,
  };
}

export function DotHero({ onStartMembership, onViewGallery }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const parallaxWrapRef = useRef(null);
  const haloRef = useRef(null);
  const logoFrameRef = useRef(null);

  const engineRef = useRef({
    phase: "ignition", // 'ignition' | 'running' | 'manual_cycle'
    startTime: 0,
    manualCycleStart: 0,
    nextEventTime: 0,
    activeEvent: null,
    flickerMode: "realistic",
    mainIntensity: 0,
    secondaryIntensity: 0,
    inView: true,
    reducedMotion: false,
    mouse: { targetX: 0, targetY: 0, currentX: 0, currentY: 0 },
  });

  const [isLoaded, setIsLoaded] = useState(false);
  const [flickerMode, setFlickerMode] = useState("realistic");

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return undefined;

    const wallBuffer = document.createElement("canvas");
    const wallCtx = wallBuffer.getContext("2d");
    const dustMotes = [];

    let width = section.clientWidth || window.innerWidth;
    let height = section.clientHeight || 680;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let resizeTimer = null;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    engineRef.current.reducedMotion = reducedMotionQuery.matches;

    const scheduleNext = (now) => {
      const mode = engineRef.current.flickerMode;
      const minGap = mode === "realistic" ? 2600 : 5200;
      const maxGap = mode === "realistic" ? 6800 : 10500;
      engineRef.current.nextEventTime = now + minGap + Math.random() * (maxGap - minGap);
    };

    const buildPlasterWall = () => {
      if (!wallCtx) return;
      wallBuffer.width = Math.max(1, Math.floor(width * dpr));
      wallBuffer.height = Math.max(1, Math.floor(height * dpr));
      wallCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Matte dark charcoal radial base
      const baseGrad = wallCtx.createRadialGradient(
        width * 0.28,
        height * 0.5,
        width * 0.04,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.9,
      );
      baseGrad.addColorStop(0, "#1c1918");
      baseGrad.addColorStop(0.45, "#131114");
      baseGrad.addColorStop(1, "#0b0a0d");
      wallCtx.fillStyle = baseGrad;
      wallCtx.fillRect(0, 0, width, height);

      // Layered mineral trowel smudges
      for (let i = 0; i < 60; i += 1) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const rx = 80 + Math.random() * 230;
        const ry = 50 + Math.random() * 160;
        const isLight = Math.random() > 0.45;
        const alpha = 0.015 + Math.random() * 0.03;

        wallCtx.save();
        wallCtx.translate(x, y);
        wallCtx.rotate(Math.random() * Math.PI);
        const g = wallCtx.createRadialGradient(0, 0, 0, 0, 0, rx);
        if (isLight) {
          g.addColorStop(0, `rgba(62, 57, 54, ${alpha})`);
          g.addColorStop(1, "rgba(62, 57, 54, 0)");
        } else {
          g.addColorStop(0, `rgba(4, 4, 5, ${alpha * 1.35})`);
          g.addColorStop(1, "rgba(4, 4, 5, 0)");
        }
        wallCtx.fillStyle = g;
        wallCtx.scale(1, ry / rx);
        wallCtx.beginPath();
        wallCtx.arc(0, 0, rx, 0, Math.PI * 2);
        wallCtx.fill();
        wallCtx.restore();
      }

      // Fine mineral plaster grain
      const imgData = wallCtx.getImageData(0, 0, wallBuffer.width, wallBuffer.height);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const grain = (Math.random() - 0.5) * 14;
        const speckle = Math.random() > 0.996 ? (Math.random() > 0.5 ? 16 : -12) : 0;
        const delta = grain + speckle;
        data[i] = Math.min(255, Math.max(0, data[i] + delta));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + delta * 0.96));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + delta * 0.92));
      }
      wallCtx.putImageData(imgData, 0, 0);

      // Subtle architectural backlit arch contour on right edge
      wallCtx.save();
      const archRadius = Math.min(width * 0.24, 340);
      const archCenterX = width * 0.95;
      const archCenterY = height * 0.58;
      wallCtx.strokeStyle = "rgba(255, 148, 52, 0.08)";
      wallCtx.lineWidth = 2;
      wallCtx.shadowColor = "rgba(255, 120, 20, 0.28)";
      wallCtx.shadowBlur = 24;
      wallCtx.beginPath();
      wallCtx.arc(archCenterX, archCenterY - archRadius * 0.25, archRadius, Math.PI, 0, false);
      wallCtx.lineTo(archCenterX + archRadius, height + 20);
      wallCtx.moveTo(archCenterX - archRadius, archCenterY - archRadius * 0.25);
      wallCtx.lineTo(archCenterX - archRadius, height + 20);
      wallCtx.stroke();
      wallCtx.restore();

      // Edge vignette
      const vig = wallCtx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.35,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85,
      );
      vig.addColorStop(0, "rgba(0, 0, 0, 0)");
      vig.addColorStop(1, "rgba(4, 4, 6, 0.62)");
      wallCtx.fillStyle = vig;
      wallCtx.fillRect(0, 0, width, height);
    };

    const initDust = () => {
      dustMotes.length = 0;
      for (let i = 0; i < DUST_COUNT; i += 1) {
        dustMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.6,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.07 - Math.random() * 0.2,
          phase: Math.random() * Math.PI * 2,
          baseAlpha: 0.12 + Math.random() * 0.26,
        });
      }
    };

    const evaluateIntensity = (now) => {
      const state = engineRef.current;
      if (state.reducedMotion) return { main: 0.96, sec: 0.96 };

      if (state.phase === "manual_cycle") {
        const dt = now - state.manualCycleStart;
        if (dt < 120) return { main: 0.08, sec: 0.05 };
        if (dt < 260) return { main: 0.03, sec: 0.02 };
        if (dt < 330) return { main: 0.68, sec: 0.4 };
        if (dt < 410) return { main: 0.14, sec: 0.08 };
        if (dt < 560) {
          const t = (dt - 410) / 150;
          return { main: 0.14 + 0.86 * t, sec: 0.08 + 0.92 * t };
        }
        state.phase = "running";
        scheduleNext(now);
      }

      if (state.phase === "ignition") {
        const elapsed = now - state.startTime;
        if (elapsed < 320) return { main: 0.04, sec: 0.02 };
        if (elapsed < 400) return { main: 0.58, sec: 0.28 };
        if (elapsed < 510) return { main: 0.08, sec: 0.04 };
        if (elapsed < 600) return { main: 0.85, sec: 0.6 };
        if (elapsed < 700) return { main: 0.18, sec: 0.12 };
        if (elapsed < 790) return { main: 0.74, sec: 0.48 };
        if (elapsed < 860) return { main: 0.34, sec: 0.24 };
        if (elapsed < 1420) {
          const t = (elapsed - 860) / 560;
          const eased = 1 - Math.pow(1 - t, 3);
          return { main: 0.34 + 0.66 * eased, sec: 0.24 + 0.76 * eased };
        }
        state.phase = "running";
        scheduleNext(now);
      }

      const breath =
        0.955 +
        Math.sin(now * 0.0032) * 0.025 +
        Math.sin(now * 0.0117) * 0.012;
      let main = breath;
      let sec = breath + Math.sin(now * 0.019 + 1.4) * 0.02;

      if (!state.activeEvent && now >= state.nextEventTime) {
        state.activeEvent = createFlickerEvent(now, state.flickerMode);
      }

      if (state.activeEvent) {
        const evt = state.activeEvent;
        const dt = now - evt.start;
        const progress = dt / evt.duration;
        if (progress >= 1) {
          state.activeEvent = null;
          scheduleNext(now);
        } else if (evt.type === "power_blink") {
          if (progress < 0.12) {
            main = 0.26;
            sec = 0.16;
          } else if (progress < 0.56) {
            main = 0.06;
            sec = 0.03;
          } else if (progress < 0.68) {
            main = 0.72;
            sec = 0.38;
          } else if (progress < 0.78) {
            main = 0.16;
            sec = 0.1;
          } else {
            const ramp = (progress - 0.78) / 0.22;
            main = 0.16 + 0.84 * ramp;
            sec = 0.1 + 0.9 * ramp;
          }
        } else if (evt.type === "buzz") {
          const wave = Math.sin(dt * 0.095) * Math.cos(dt * 0.043);
          main = wave > 0 ? 0.92 : 0.25;
          sec = wave > 0.15 ? 0.85 : 0.15;
        } else {
          const dipCurve = Math.sin(progress * Math.PI);
          main = Math.max(0.12, breath - dipCurve * (1 - evt.depth));
          sec = Math.max(0.08, main - dipCurve * 0.12);
        }
      }

      return {
        main: Math.min(1, Math.max(0, main)),
        sec: Math.min(1, Math.max(0, sec)),
      };
    };

    const drawStaticOrFrame = (now) => {
      const state = engineRef.current;
      const { main, sec } = evaluateIntensity(now);
      state.mainIntensity = main;
      state.secondaryIntensity = sec;

      section.style.setProperty("--neon-intensity", main.toFixed(3));
      section.style.setProperty("--neon-secondary-intensity", sec.toFixed(3));

      const m = state.mouse;
      m.currentX += (m.targetX - m.currentX) * 0.065;
      m.currentY += (m.targetY - m.currentY) * 0.065;

      if (parallaxWrapRef.current && !state.reducedMotion) {
        const rotY = m.currentX * 5;
        const rotX = -m.currentY * 4;
        const tx = m.currentX * 9;
        const ty = m.currentY * 7;
        parallaxWrapRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (haloRef.current && !state.reducedMotion) {
        const hx = -m.currentX * 14;
        const hy = -m.currentY * 12;
        haloRef.current.style.transform = `translate3d(${hx.toFixed(2)}px, ${hy.toFixed(2)}px, 0)`;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(wallBuffer, 0, 0, width, height);

      if (logoFrameRef.current && main > 0.02) {
        const sectionRect = section.getBoundingClientRect();
        const logoRect = logoFrameRef.current.getBoundingClientRect();
        const cx = logoRect.left - sectionRect.left + logoRect.width * 0.5 - m.currentX * 8;
        const cy = logoRect.top - sectionRect.top + logoRect.height * 0.48 - m.currentY * 8;
        const radius = Math.max(logoRect.width, logoRect.height) * 1.18;

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.04, cx, cy, radius);
        glowGrad.addColorStop(0, `rgba(255, 132, 34, ${(0.34 * main).toFixed(3)})`);
        glowGrad.addColorStop(0.3, `rgba(255, 92, 12, ${(0.19 * main).toFixed(3)})`);
        glowGrad.addColorStop(0.62, `rgba(210, 56, 0, ${(0.07 * main).toFixed(3)})`);
        glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glowGrad;
        ctx.fillRect(0, 0, width, height);

        const lowerCy = logoRect.top - sectionRect.top + logoRect.height * 0.78;
        const lowerRadius = logoRect.width * 0.65;
        const secGrad = ctx.createRadialGradient(cx, lowerCy, 8, cx, lowerCy, lowerRadius);
        secGrad.addColorStop(0, `rgba(255, 120, 24, ${(0.16 * sec).toFixed(3)})`);
        secGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = secGrad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();

        if (!state.reducedMotion) {
          for (let i = 0; i < dustMotes.length; i += 1) {
            const p = dustMotes[i];
            p.x += p.vx + Math.sin(now * 0.0008 + p.phase) * 0.08;
            p.y += p.vy;
            if (p.y < -10) {
              p.y = height + 10;
              p.x = Math.random() * width;
            }
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;

            const dx = p.x - cx;
            const dy = p.y - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const proximity = Math.max(0, 1 - dist / (radius * 0.95));
            const alpha = p.baseAlpha * 0.22 + proximity * main * 0.58;
            if (alpha > 0.03) {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255, ${Math.round(185 + proximity * 55)}, ${Math.round(115 + proximity * 60)}, ${alpha.toFixed(3)})`;
              ctx.fill();
            }
          }
        }
      }
    };

    const tick = (now) => {
      if (!engineRef.current.inView || document.hidden) {
        rafId = null;
        return;
      }
      drawStaticOrFrame(now);
      if (!engineRef.current.reducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId !== null || !engineRef.current.inView || document.hidden) return;
      rafId = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      width = section.clientWidth || window.innerWidth;
      height = section.clientHeight || 680;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      buildPlasterWall();
      initDust();
      drawStaticOrFrame(performance.now());
    };

    const onMouseMove = (event) => {
      if (engineRef.current.reducedMotion) return;
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      engineRef.current.mouse.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      engineRef.current.mouse.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onVisibility = () => {
      if (!document.hidden) ensureLoop();
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(handleResize, 120);
    };

    const onMotionChange = (event) => {
      engineRef.current.reducedMotion = event.matches;
      drawStaticOrFrame(performance.now());
      if (!event.matches) ensureLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        engineRef.current.inView = visible;
        if (visible) ensureLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(section);

    handleResize();
    engineRef.current.startTime = performance.now();
    const loadFrame = requestAnimationFrame(() => setIsLoaded(true));
    ensureLoop();

    section.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotionQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(loadFrame);
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      observer.disconnect();
      section.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  function handleReplayEntrance() {
    setIsLoaded(false);
    const state = engineRef.current;
    state.activeEvent = null;
    state.phase = "ignition";
    state.mainIntensity = 0;
    state.secondaryIntensity = 0;
    if (sectionRef.current) {
      sectionRef.current.style.setProperty("--neon-intensity", "0");
      sectionRef.current.style.setProperty("--neon-secondary-intensity", "0");
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        state.startTime = performance.now();
        setIsLoaded(true);
      });
    });
  }

  function handlePowerCycle() {
    const state = engineRef.current;
    state.activeEvent = null;
    state.phase = "manual_cycle";
    state.manualCycleStart = performance.now();
  }

  function handleToggleFlickerMode() {
    const next = flickerMode === "realistic" ? "subtle" : "realistic";
    setFlickerMode(next);
    engineRef.current.flickerMode = next;
    engineRef.current.activeEvent = null;
    engineRef.current.nextEventTime = performance.now() + (next === "realistic" ? 2600 : 5200);
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`dg-neon-hero relative overflow-hidden border-b border-outline-variant ${
        isLoaded ? "is-loaded" : ""
      }`}
    >
      {/* Procedural dark charcoal plaster wall canvas (natural DOM order so screen blend pierces cleanly) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <canvas ref={canvasRef} className="dg-wall-canvas h-full w-full block" />
      </div>

      {/* Synchronized ambient warm amber wall spill */}
      <div className="dg-ambient-wall-spill absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Bottom fade seam into Stats Band */}
      <div
        className="absolute inset-x-0 bottom-0 h-24 pointer-events-none bg-gradient-to-t from-surface-container-low/95 via-surface-container-low/30 to-transparent"
        aria-hidden="true"
      />

      {/* Main RTL Two-Column Hero Content (no z-index isolation so neon logo blends directly into wall) */}
      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-20 lg:py-20 min-h-[calc(100vh-72px)] max-h-[920px] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* RIGHT COLUMN (RTL): Persian Copy, Headline, CTAs & Highlights */}
          <div className="lg:col-span-7 flex flex-col items-start text-right order-1">
            <div className="dg-reveal-eyebrow inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-amber-400/20 backdrop-blur-md mb-6">
              <span className="dg-amber-pulse-dot w-2 h-2 rounded-full bg-[#ff9f43]" aria-hidden="true" />
              <span className="font-label text-[12px] sm:text-[13px] font-semibold text-amber-200/95 tracking-wide">
                باشگاه تخصصی بانوان دات
              </span>
            </div>

            <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[48px] xl:text-[56px] font-bold leading-[1.24] tracking-tight text-white mb-6">
              <span className="dg-headline-mask block">
                <span className="dg-headline-line-1">قدرت و زیبایی،</span>
              </span>
              <span className="dg-headline-mask block mt-1">
                <span className="dg-headline-line-2 lg:whitespace-nowrap">
                  در <span className="dg-amber-gradient-text">نقطه‌ای فراتر</span> از انتظار
                </span>
              </span>
            </h1>

            <p className="dg-reveal-subtext font-body text-[15px] sm:text-[17px] leading-[1.85] text-[#d6d0c8] max-w-[480px] mb-9">
              فضایی اختصاصی، آرام و مدرن برای بانوانی که به دنبال تمرین حرفه‌ای، انرژی مثبت و ساختن قوی‌ترین نسخه از خودشان هستند.
            </p>

            <div className="dg-reveal-cta flex flex-wrap items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10">
              <button
                type="button"
                onClick={onStartMembership}
                className="dg-btn-primary-amber text-white font-label font-bold text-[14px] sm:text-[15px] px-7 sm:px-8 min-h-[52px] rounded-2xl inline-flex items-center justify-center gap-2.5 w-full sm:w-auto cursor-pointer"
              >
                <span>شروع عضویت</span>
                <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onViewGallery}
                className="dg-btn-secondary-glass text-stone-100 font-label font-medium text-[14px] sm:text-[15px] px-6 sm:px-7 min-h-[52px] rounded-2xl inline-flex items-center justify-center gap-2.5 w-full sm:w-auto cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-amber-500/15 border border-amber-400/35 inline-flex items-center justify-center text-amber-300">
                  <Play className="h-3.5 w-3.5 fill-amber-300/20" aria-hidden="true" />
                </span>
                <span>مشاهده فضای باشگاه</span>
              </button>
            </div>

            <div className="dg-reveal-highlights w-full pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-y-3 gap-x-5 sm:gap-x-6 font-label text-[12px] sm:text-[13px] font-medium text-stone-300/90">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff9f43]/90" aria-hidden="true" />
                <span>۱۰۰٪ اختصاصی بانوان</span>
              </div>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/15" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff9f43]/90" aria-hidden="true" />
                <span>تجهیزات مدرن و استاندارد</span>
              </div>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/15" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff9f43]/90" aria-hidden="true" />
                <span>مربیان حرفه‌ای و اختصاصی</span>
              </div>
            </div>
          </div>

          {/* LEFT COLUMN (RTL): Mounted Neon Dot Logo Sign with Live Flicker & 3D Parallax */}
          <div className="lg:col-span-5 order-2 flex items-center justify-center">
            <div className="dg-neon-stage w-full">
              <div ref={haloRef} className="dg-neon-wall-halo" aria-hidden="true" />

              <div ref={parallaxWrapRef} className="dg-neon-parallax-wrap">
                <div ref={logoFrameRef} className="dg-neon-logo-frame relative w-full h-full flex items-center justify-center">
                  {/* Live incandescent neon layer blended directly onto the plaster wall */}
                  <img
                    src={image("dot-logo")}
                    alt="لوگوی نئون باشگاه بانوان دات"
                    className="dg-neon-logo-lit pointer-events-none select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Neon Controls Pill (scoped to bottom-left of hero) */}
      <div className="dg-hero-control-pill absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 rounded-2xl p-1.5 flex items-center gap-1.5 text-[12px] font-label">
        <button
          type="button"
          onClick={handleReplayEntrance}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-stone-200 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          title="پخش مجدد انیمیشن ورود و روشن شدن نئون"
        >
          <RotateCcw className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>پخش مجدد</span>
        </button>

        <span className="h-4 w-px bg-white/10" aria-hidden="true" />

        <button
          type="button"
          onClick={handlePowerCycle}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-stone-200 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          title="تست خاموش و روشن شدن نئون"
        >
          <Power className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>نئون</span>
        </button>

        <span className="h-4 w-px bg-white/10 hidden sm:inline-block" aria-hidden="true" />

        <button
          type="button"
          onClick={handleToggleFlickerMode}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/20 transition-colors cursor-pointer"
          title="تغییر شدت چشمک زدن نئون"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden="true" />
          <span>{flickerMode === "realistic" ? "شدت: واقعی" : "شدت: ملایم"}</span>
        </button>
      </div>
    </section>
  );
}

export default DotHero;
