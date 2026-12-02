"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildJack, updateJack } from "./build-jack";
import { JACK_LABELS, JACK_STAGES, STAGE_STARTS, stageForProgress } from "./jack-data";
import { formatNumber } from "@/lib/format";

const LABEL_W = 252;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

type LabelState = { side: "L" | "R"; y: number; placed: boolean; shown: boolean };

function radialTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    gradient.addColorStop(0, "rgba(255,255,255,0.18)");
    gradient.addColorStop(0.55, "rgba(255,255,255,0.05)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function JackViewer() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const hudRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef(0);
  const [stage, setStage] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!host || !section || !sticky) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFailed(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 90);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.65;

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(5, 10, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -9;
    key.shadow.camera.right = 9;
    key.shadow.camera.top = 9;
    key.shadow.camera.bottom = -9;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 40;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    key.target.position.set(-0.5, 0, 0);
    scene.add(key, key.target);

    const rim = new THREE.PointLight(0xff3d2e, 110, 34, 2);
    rim.position.set(-5.5, 3.5, -4.5);
    const fill = new THREE.PointLight(0x7aa8ff, 45, 34, 2);
    fill.position.set(6.5, 2.5, 5.5);
    scene.add(rim, fill);

    /* کف: هاله‌ی نرم نور، گیرنده‌ی سایه و حلقه‌های رنگی. */
    const floorTexture = radialTexture();
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(7.5, 96),
      new THREE.MeshBasicMaterial({ map: floorTexture, transparent: true, depthWrite: false }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(-0.5, 0.001, 0);
    scene.add(disc);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xff3d2e,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    [
      [3.95, 3.98],
      [6.0, 6.014],
    ].forEach(([inner, outer]) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(inner, outer, 160), ringMaterial);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(-0.5, 0.004, 0);
      scene.add(ring);
    });

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ opacity: 0.55 }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.003;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const { root, parts } = buildJack();
    scene.add(root);

    const partMap = new Map(parts.map((part) => [part.key, part]));
    const labelStates: LabelState[] = JACK_LABELS.map(() => ({
      side: "L",
      y: 0,
      placed: false,
      shown: false,
    }));
    const projected = new THREE.Vector3();
    const camTarget = new THREE.Vector3(-0.55, 1.15, 0);
    const pointerTarget = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const headerEl = document.querySelector("header");
    const headerHeight = () => (headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 64);

    const layout = () => {
      const h = headerHeight();
      sticky.style.top = `${h}px`;
      sticky.style.height = `calc(100svh - ${h}px)`;
    };

    let target = 0;
    let current = 0;
    const readScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - sticky.offsetHeight;
      target = total > 0 ? clamp((headerHeight() - rect.top) / total, 0, 1) : 0;
    };

    const resize = () => {
      layout();
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      readScroll();
    };

    const updateLabels = (w: number, h: number, dt: number) => {
      const enabled = w >= 880;
      const entries: { i: number; sx: number; sy: number; vis: number; order: number }[] = [];

      JACK_LABELS.forEach((label, i) => {
        const el = labelRefs.current[i];
        const line = lineRefs.current[i];
        const dot = dotRefs.current[i];
        const part = partMap.get(label.key);
        const state = labelStates[i];
        if (!el || !line || !dot || !part) return;

        const vis = enabled ? clamp((part.t - 0.5) / 0.35, 0, 1) : 0;
        if (vis <= 0.001) {
          if (state.shown) {
            el.style.opacity = "0";
            line.setAttribute("opacity", "0");
            dot.setAttribute("opacity", "0");
            state.shown = false;
          }
          state.placed = false;
          return;
        }

        projected.copy(part.anchor);
        part.group.localToWorld(projected);
        projected.project(camera);
        const sx = (projected.x * 0.5 + 0.5) * w;
        const sy = (1 - (projected.y * 0.5 + 0.5)) * h;

        if (!state.placed) state.side = sx < w / 2 ? "L" : "R";
        else if (state.side === "L" && sx > w / 2 + 60) state.side = "R";
        else if (state.side === "R" && sx < w / 2 - 60) state.side = "L";

        // ترتیب برچسب‌ها بر اساس جای نهایی قطعه تعیین می‌شود، نه موقعیت لحظه‌ای —
        // وگرنه نوسان قطعه باعث جابه‌جایی برچسب‌ها می‌شد.
        const order = -(part.home.y + part.explode.y) + 0.3 * (part.home.z + part.explode.z);
        entries.push({ i, sx, sy, vis, order });
      });

      (["L", "R"] as const).forEach((side) => {
        const list = entries
          .filter((entry) => labelStates[entry.i].side === side)
          .sort((a, b) => a.order - b.order);
        if (list.length === 0) return;

        const top = 64;
        const gap = 42;
        const bottom = Math.max(h - 215, top + (list.length - 1) * gap);
        const ys: number[] = [];
        list.forEach((entry, k) => {
          ys[k] = Math.max(entry.sy - 16, k === 0 ? top : ys[k - 1] + gap);
        });
        for (let k = list.length - 1; k >= 0; k -= 1) {
          const maxY = k === list.length - 1 ? bottom : ys[k + 1] - gap;
          if (ys[k] > maxY) ys[k] = maxY;
        }

        list.forEach((entry, k) => {
          const state = labelStates[entry.i];
          const el = labelRefs.current[entry.i];
          const line = lineRefs.current[entry.i];
          const dot = dotRefs.current[entry.i];
          if (!el || !line || !dot) return;

          state.y = state.placed ? state.y + (ys[k] - state.y) * Math.min(1, dt * 12) : ys[k];
          state.placed = true;
          state.shown = true;

          const x = side === "L" ? 18 : w - 18 - LABEL_W;
          const edge = side === "L" ? x + LABEL_W : x;
          el.dataset.side = side;
          el.style.transform = `translate(${x}px, ${state.y}px)`;
          el.style.opacity = String(entry.vis);

          line.setAttribute("x1", String(entry.sx));
          line.setAttribute("y1", String(entry.sy));
          line.setAttribute("x2", String(edge));
          line.setAttribute("y2", String(state.y + 18));
          line.setAttribute("opacity", String(entry.vis * 0.7));
          dot.setAttribute("cx", String(entry.sx));
          dot.setAttribute("cy", String(entry.sy));
          dot.setAttribute("opacity", String(entry.vis));
        });
      });
    };

    let raf = 0;
    let visible = true;
    let last = performance.now();
    const startTime = last;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = (now - startTime) / 1000;

      current = reduceMotion ? target : current + (target - current) * (1 - Math.exp(-dt * 6));
      if (Math.abs(target - current) < 0.0002) current = target;

      updateJack(parts, current, time);

      const w = host.clientWidth;
      const h = host.clientHeight;
      pointer.x += (pointerTarget.x - pointer.x) * 0.05;
      pointer.y += (pointerTarget.y - pointer.y) * 0.05;

      // دوربین زودتر عقب می‌رود تا زین (اولین قطعه‌ای که بالا می‌رود) از کادر بیرون نزند.
      const e = smooth(clamp((current - 0.02) / 0.42, 0, 1));
      const aspect = w / Math.max(h, 1);
      const fit = aspect < 1.5 ? 1 + (1.5 - aspect) * 0.85 : 1;
      const radius = lerp(8.9, 18, e) * fit;
      const azimuth = lerp(0.95, 0.42, e) + Math.sin(time * 0.25) * 0.04 + pointer.x * 0.14;
      const elevation = lerp(0.24, 0.3, e) + pointer.y * 0.05;
      camTarget.set(lerp(-0.55, -0.5, e), lerp(1.15, 2.3, e) - (aspect < 1 ? 0.4 : 0), 0);
      camera.position.set(
        camTarget.x + radius * Math.sin(azimuth) * Math.cos(elevation),
        camTarget.y + radius * Math.sin(elevation),
        camTarget.z + radius * Math.cos(azimuth) * Math.cos(elevation),
      );
      camera.lookAt(camTarget);
      // تصویر کمی بالا می‌رود تا مدل از کارت توضیح پایین صفحه بیرون نزند.
      camera.setViewOffset(w, h, 0, h * (w < 880 ? 0.17 : lerp(0.135, 0.125, e)), w, h);
      camera.updateMatrixWorld();
      root.updateMatrixWorld(true);

      rim.intensity = 110 * (0.7 + 0.5 * e);
      ringMaterial.opacity = 0.18 + 0.2 * (1 - e);

      updateLabels(w, h, dt);

      if (hudRef.current) hudRef.current.textContent = `${formatNumber(Math.round(current * 100))}٪`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${current.toFixed(4)})`;
      const nextStage = stageForProgress(current);
      if (nextStage !== stageRef.current) {
        stageRef.current = nextStage;
        setStage(nextStage);
      }

      renderer.render(scene, camera);
    };

    const onPointer = (event: PointerEvent) => {
      const rect = sticky.getBoundingClientRect();
      pointerTarget.x = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      pointerTarget.y = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "120px 0px" },
    );
    intersection.observe(section);

    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);
    sticky.addEventListener("pointermove", onPointer);

    resize();
    current = target;
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", resize);
      sticky.removeEventListener("pointermove", onPointer);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material: THREE.Material & { map?: THREE.Texture | null }) => {
            material.map?.dispose();
            material.dispose();
          });
        }
      });
      floorTexture.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  const current = JACK_STAGES[stage];

  return (
    <section
      ref={sectionRef}
      aria-label="جداسازی سه‌بعدی جک ۲۰ تن تعمیرگاهی"
      className="relative h-[430vh] md:h-[600vh]"
    >
      <div
        ref={stickyRef}
        className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden border-y border-white/10 bg-ink"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 45%, rgba(255,61,46,0.16), transparent 70%), radial-gradient(40% 40% at 18% 82%, rgba(255,176,32,0.07), transparent 70%)",
          }}
        />
        <div className="grid-lines fade-mask-b pointer-events-none absolute inset-0 opacity-25" />

        <div ref={hostRef} className="absolute inset-0" />

        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink/80 p-8 text-center">
            <div className="relative h-56 w-56 overflow-hidden rounded-3xl ring-1 ring-white/10">
              <Image
                src="/images/cat-jacks.jpg"
                alt="تجهیزات سنگین بالابر تعمیرگاه"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
            <p className="display text-lg text-white">نمای سه‌بعدی به WebGL نیاز دارد</p>
            <p className="max-w-sm text-sm leading-loose text-zinc-400">
              مرورگر شما نتوانست زمینه‌ی WebGL را باز کند. شتاب‌دهی سخت‌افزاری را فعال کنید تا جک را
              بازشده ببینید — مشخصات فنی و فهرست قطعات پایین صفحه در دسترس است.
            </p>
          </div>
        ) : null}

        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" aria-hidden>
          {JACK_LABELS.map((label, i) => (
            <g key={label.key}>
              <line
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="1"
                opacity="0"
              />
              <circle
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                r="3.5"
                fill="#ff3d2e"
                stroke="#07080b"
                strokeWidth="1.5"
                opacity="0"
              />
            </g>
          ))}
        </svg>

        {JACK_LABELS.map((label, i) => (
          <div
            key={label.key}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            data-side="L"
            className="group pointer-events-none absolute left-0 top-0 hidden opacity-0 md:block"
            style={{ width: LABEL_W, willChange: "transform, opacity" }}
          >
            <div className="flex items-center gap-2 rounded-lg bg-ink/80 px-2.5 py-1.5 ring-1 ring-white/10 backdrop-blur group-data-[side=R]:flex-row-reverse group-data-[side=R]:text-end">
              <span className="mono rounded bg-accent px-1.5 py-1 text-[9px] font-bold leading-none text-white">
                {formatNumber(label.no)}
              </span>
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block truncate text-[11px] font-semibold text-white">{label.title}</span>
                <span className="kicker block truncate">{label.spec}</span>
              </span>
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute start-4 top-4 sm:start-6 sm:top-5">
          <p className="eyebrow">جداسازی تعاملی</p>
          <p className="display mt-1 text-base text-white sm:text-lg">جک تعمیرگاهی JX-20</p>
        </div>
        <div className="pointer-events-none absolute end-4 top-4 text-end sm:end-6 sm:top-5">
          <p className="kicker">میزان بازشدن</p>
          <p className="mono text-lg font-bold text-white">
            <span ref={hudRef}>۰٪</span>
          </p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center px-4 pb-5">
          <div
            key={stage}
            className="animate-fade-up pointer-events-auto w-full max-w-2xl rounded-2xl bg-ink/85 p-4 ring-1 ring-white/10 backdrop-blur-xl sm:p-5"
          >
            <p className="eyebrow">{current.eyebrow}</p>
            <h2 className="display mt-1.5 text-lg text-white sm:text-xl">{current.title}</h2>
            <p className="mt-1.5 text-[13px] leading-loose text-zinc-400">{current.body}</p>
            {stage === 0 ? (
              <p className="mono mt-4 flex items-center gap-2 text-[11px] font-semibold text-zinc-500">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
                برای باز کردن قطعات، اسکرول کنید ↓
              </p>
            ) : null}
            {stage === 4 ? (
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/catalog?category=jacks" className="btn-primary">
                  خرید جک تعمیرگاهی
                </Link>
                <Link href="/catalog?category=jacks&q=کیت" className="btn-dark">
                  کیت سرویس و واشر
                </Link>
              </div>
            ) : null}
            <div className="mt-4 flex items-center gap-1.5">
              {STAGE_STARTS.map((_, index) => (
                <span
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    index <= stage ? "bg-accent" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
          <div ref={barRef} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </section>
  );
}
