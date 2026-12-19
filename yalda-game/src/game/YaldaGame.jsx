import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createRun, step, summarize, ARENA, KORSI, BOSS } from './sim.js';
import { renderFrame } from './render.js';
import { FIRST_REWARD_LEVEL, LEVELS, TICK_HZ, MAX_DISCOUNT_PERCENT } from './levels.js';
import { toFa, percentLabel, clockLabel, secondsLeftLabel } from './format.js';
import './yalda.css';

const AIM_KEY_SPEED = 7;
const TOUCH_AIM_OFFSET_PX = 90;
const HUD_EVERY_FRAMES = 6;
const HINT_MS = 2500;
const BANNER_MS = 3200;

function newSeed() {
  const buffer = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buffer);
  return buffer[0] || 1;
}

function createInput() {
  return {
    aimX: KORSI.x,
    aimY: 200,
    fire: false,
    bomb: false,
    keys: { left: false, right: false, up: false, down: false },
    touchId: null,
  };
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function WatermelonSlice({ filled }) {
  return (
    <svg className={filled ? 'yg-slice' : 'yg-slice yg-slice--empty'} viewBox="0 0 26 18" width="26" height="18" aria-hidden="true">
      <path d="M1 2 H25 A12 12 0 0 1 1 2 Z" />
      {filled ? (
        <>
          <circle cx="8" cy="7" r="1.1" className="yg-seed" />
          <circle cx="13" cy="10" r="1.1" className="yg-seed" />
          <circle cx="18" cy="7" r="1.1" className="yg-seed" />
        </>
      ) : null}
    </svg>
  );
}

function EndCard({ summary, priorBestPercent, onRetry }) {
  const securedPercent = Math.max(priorBestPercent, summary.runRewardPercent);
  const victory = summary.status === 'victory';
  const level3 = LEVELS[FIRST_REWARD_LEVEL - 1];

  let message;
  if (victory) {
    message = `سپیده‌دم رسید. ${percentLabel(MAX_DISCOUNT_PERCENT)} تخفیف پیش‌نمایش گرفتی.`;
  } else if (securedPercent === 0) {
    const remaining = level3.enterSeconds - (summary.endedSeconds ?? 0);
    message = `هنوز به مرحلهٔ ${toFa(FIRST_REWARD_LEVEL)} نرسیدی. ${secondsLeftLabel(remaining)} ثانیهٔ دیگر تا ورود به آن مرحله مانده بود.`;
  } else if (securedPercent >= MAX_DISCOUNT_PERCENT) {
    message = `${percentLabel(securedPercent)} تخفیفت محفوظ موند. به سقف ${percentLabel(MAX_DISCOUNT_PERCENT)} رسیدی.`;
  } else {
    message = `${percentLabel(securedPercent)} تخفیفت محفوظ موند. تا ${percentLabel(securedPercent + 10)} فقط یه مرحله مونده.`;
  }

  return (
    <div className="yg-card" role="dialog" aria-modal="false" aria-labelledby="yg-end-title">
      <p className="yg-eyebrow">{victory ? 'کارت پیروزی' : 'پایان دفاع'}</p>
      <h2 id="yg-end-title" className="yg-title">
        {victory ? 'سپیده‌دم' : 'شب ادامه داشت'}
      </h2>
      <p className="yg-secured" aria-live="polite">
        {securedPercent > 0 ? (
          <strong className="yg-secured-value">{percentLabel(securedPercent)}</strong>
        ) : (
          <strong className="yg-secured-value">۰٪</strong>
        )}
        <span>{message}</span>
      </p>
      <dl className="yg-stats">
        <div>
          <dt>مرحلهٔ رسیده</dt>
          <dd>{toFa(summary.level)} · {summary.levelName}</dd>
        </div>
        <div>
          <dt>کشته‌ها</dt>
          <dd>{toFa(summary.kills)}</dd>
        </div>
        <div>
          <dt>جان باقی‌مانده</dt>
          <dd>{toFa(summary.hearts)}</dd>
        </div>
      </dl>
      <div className="yg-actions">
        <button type="button" className="yg-btn yg-btn--primary" onClick={onRetry}>
          دوباره بازی کن
        </button>
        <Link className="yg-btn" to="/">
          صفحهٔ اصلی و جایزه‌ها
        </Link>
      </div>
      <p className="yg-note">
        این نسخه فقط پیش‌نمایش است. کد تخفیف واقعی صادر نمی‌شود و پرداخت هنوز وصل نیست.
      </p>
    </div>
  );
}

export default function YaldaGame({ priorBestPercent = 0, onFinish, onRetry }) {
  const canvasRef = useRef(null);
  const surfaceRef = useRef(null);
  // One run and one input object per mount. Retry remounts the component with a new seed.
  const [run] = useState(() => createRun({ seed: newSeed() }));
  const inputRef = useRef(createInput());
  const pausedRef = useRef(false);
  const endedRef = useRef(false);
  const onFinishRef = useRef(onFinish);

  const [paused, setPaused] = useState(false);
  const [hud, setHud] = useState(() => summarize(run));
  const [ended, setEnded] = useState(null);
  const [hint, setHint] = useState(true);
  const [banner, setBanner] = useState(null);
  const [coarse] = useState(() => globalThis.matchMedia?.('(pointer: coarse)').matches ?? false);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const togglePause = () => {
    if (endedRef.current) return;
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  };

  // Fixed-step loop: the simulation advances in ticks, rendering happens every frame.
  useEffect(() => {
    const input = inputRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
    canvas.width = ARENA.width * dpr;
    canvas.height = ARENA.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stepSeconds = 1 / TICK_HZ;
    let raf = 0;
    let last = globalThis.performance.now();
    let acc = 0;
    let frames = 0;
    let shownLevel = 1;

    const loop = (now) => {
      raf = globalThis.requestAnimationFrame(loop);
      const delta = Math.min(0.25, (now - last) / 1000);
      last = now;
      if (!pausedRef.current && run.status === 'running') {
        acc += delta;
        let guard = 0;
        while (acc >= stepSeconds && guard < 12 && run.status === 'running') {
          acc -= stepSeconds;
          guard += 1;
          if (input.keys.left) input.aimX -= AIM_KEY_SPEED;
          if (input.keys.right) input.aimX += AIM_KEY_SPEED;
          if (input.keys.up) input.aimY -= AIM_KEY_SPEED;
          if (input.keys.down) input.aimY += AIM_KEY_SPEED;
          input.aimX = clamp(input.aimX, 0, ARENA.width);
          input.aimY = clamp(input.aimY, 0, ARENA.height);
          step(run, { aim: { x: input.aimX, y: input.aimY }, fire: input.fire, bomb: input.bomb });
          input.bomb = false;
        }
      }
      renderFrame(ctx, run, { x: input.aimX, y: input.aimY });
      frames += 1;
      if (frames % HUD_EVERY_FRAMES === 0 || run.status !== 'running') {
        const view = summarize(run);
        setHud(view);
        // Non-blocking level-entry notice (only from confirmed simulation state).
        if (view.level > shownLevel) {
          shownLevel = view.level;
          if (view.runRewardPercent > 0) {
            const nextText = view.nextRewardPercent ? ` • مرحلهٔ بعد ${percentLabel(view.nextRewardPercent)}` : '';
            setBanner(`${percentLabel(view.runRewardPercent)} تخفیف گرفتی${nextText}`);
            globalThis.setTimeout(() => setBanner(null), BANNER_MS);
          }
        }
      }
      if (run.status !== 'running' && !endedRef.current) {
        endedRef.current = true;
        input.fire = false;
        const summary = summarize(run);
        setHud(summary);
        setEnded(summary);
        onFinishRef.current?.(summary);
      }
    };
    raf = globalThis.requestAnimationFrame(loop);
    return () => globalThis.cancelAnimationFrame(raf);
  }, [run]);

  useEffect(() => {
    const timer = globalThis.setTimeout(() => setHint(false), HINT_MS);
    return () => globalThis.clearTimeout(timer);
  }, []);

  // Pause when the tab is hidden; keyboard controls and focus loss.
  useEffect(() => {
    const input = inputRef.current;
    const applyPause = (value) => {
      pausedRef.current = value;
      setPaused(value);
    };
    const togglePause = () => {
      if (endedRef.current) return;
      applyPause(!pausedRef.current);
    };
    const onHide = () => {
      if (globalThis.document.hidden && !endedRef.current) applyPause(true);
    };
    const onKeyDown = (event) => {
      const { key } = event;
      const onControl = event.target instanceof globalThis.HTMLElement && event.target.closest('button, a, input, textarea');
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) event.preventDefault();
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') input.keys.left = true;
      if (key === 'ArrowRight' || key === 'd' || key === 'D') input.keys.right = true;
      if (key === 'ArrowUp' || key === 'w' || key === 'W') input.keys.up = true;
      if (key === 'ArrowDown' || key === 's' || key === 'S') input.keys.down = true;
      if (key === ' ' && !onControl) {
        event.preventDefault();
        input.fire = true;
      }
      if ((key === 'b' || key === 'B') && !event.repeat && !pausedRef.current) input.bomb = true;
      if ((key === 'p' || key === 'P' || key === 'Escape') && !event.repeat) togglePause();
    };
    const onKeyUp = (event) => {
      const { key } = event;
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') input.keys.left = false;
      if (key === 'ArrowRight' || key === 'd' || key === 'D') input.keys.right = false;
      if (key === 'ArrowUp' || key === 'w' || key === 'W') input.keys.up = false;
      if (key === 'ArrowDown' || key === 's' || key === 'S') input.keys.down = false;
      if (key === ' ') input.fire = false;
    };
    const onBlur = () => {
      input.fire = false;
      input.keys = { left: false, right: false, up: false, down: false };
      if (!endedRef.current) applyPause(true);
    };
    globalThis.document.addEventListener('visibilitychange', onHide);
    globalThis.addEventListener('keydown', onKeyDown);
    globalThis.addEventListener('keyup', onKeyUp);
    globalThis.addEventListener('blur', onBlur);
    return () => {
      globalThis.document.removeEventListener('visibilitychange', onHide);
      globalThis.removeEventListener('keydown', onKeyDown);
      globalThis.removeEventListener('keyup', onKeyUp);
      globalThis.removeEventListener('blur', onBlur);
    };
  }, []);

  // The play surface must not scroll the page on touch devices.
  useEffect(() => {
    const surface = surfaceRef.current;
    const block = (event) => event.preventDefault();
    surface.addEventListener('touchmove', block, { passive: false });
    return () => surface.removeEventListener('touchmove', block);
  }, []);

  const toArena = (clientX, clientY, offsetPx) => {
    const input = inputRef.current;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * ARENA.width;
    const y = ((clientY - rect.top) / rect.height) * ARENA.height - (offsetPx / rect.height) * ARENA.height;
    input.aimX = clamp(x, 0, ARENA.width);
    input.aimY = clamp(y, 0, ARENA.height);
  };

  const onPointerDown = (event) => {
    const input = inputRef.current;
    if (pausedRef.current || endedRef.current) return;
    canvasRef.current.setPointerCapture?.(event.pointerId);
    if (event.pointerType === 'touch') {
      input.touchId = event.pointerId;
      input.fire = true;
      toArena(event.clientX, event.clientY, TOUCH_AIM_OFFSET_PX);
      return;
    }
    if (event.button === 0) input.fire = true;
    toArena(event.clientX, event.clientY, 0);
  };

  const onPointerMove = (event) => {
    const input = inputRef.current;
    if (event.pointerType === 'touch') {
      if (input.touchId === event.pointerId) toArena(event.clientX, event.clientY, TOUCH_AIM_OFFSET_PX);
      return;
    }
    toArena(event.clientX, event.clientY, 0);
  };

  const onPointerEnd = (event) => {
    const input = inputRef.current;
    if (event.pointerType === 'touch') {
      if (input.touchId !== event.pointerId) return;
      input.touchId = null;
    }
    input.fire = false;
  };

  const onBombPress = (event) => {
    event.preventDefault();
    if (!pausedRef.current && !endedRef.current) inputRef.current.bomb = true;
  };

  const onPointerLeave = (event) => {
    if (event.pointerType !== 'touch') inputRef.current.fire = false;
  };

  const bossActive = hud.level >= BOSS.level;
  const nextText = hud.nextLevel
    ? `${percentLabel(hud.nextRewardPercent)} در مرحلهٔ ${toFa(hud.nextLevel)} · ${toFa(hud.nextLevelSeconds)} ثانیه`
    : 'همه‌چیز باز شد';
  const securedPercent = Math.max(priorBestPercent, hud.runRewardPercent);
  const hearts = Array.from({ length: 5 }, (_, index) => index < hud.hearts);

  return (
    <section className="yg-root" dir="rtl" aria-label="بازی دفاع از سفرهٔ یلدا">
      <div className="yg-stage" ref={surfaceRef}>
        <canvas
          ref={canvasRef}
          className="yg-canvas"
          role="img"
          aria-label={`مرحلهٔ ${toFa(hud.level)}، ${toFa(hud.hearts)} جان، ${toFa(hud.kills)} کشته`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onPointerLeave={onPointerLeave}
        />

        <div className="yg-hud" aria-live="off">
          <div className="yg-hud-row">
            <div className="yg-hearts" role="img" aria-label={`جان: ${toFa(hud.hearts)} از ${toFa(5)}`}>
              {hearts.map((filled, index) => (
                <WatermelonSlice key={index} filled={filled} />
              ))}
            </div>
            <div className="yg-clock" aria-label="زمان">{clockLabel(hud.seconds)}</div>
            <button type="button" className="yg-icon-btn" onClick={togglePause} aria-pressed={paused}>
              {paused ? 'ادامه' : 'مکث'}
            </button>
          </div>
          <div className="yg-hud-row yg-hud-meta">
            <span>مرحلهٔ {toFa(hud.level)}: {hud.levelName}</span>
            <span>کشته: {toFa(hud.kills)}</span>
          </div>
          <div className="yg-hud-row yg-hud-meta">
            <span>بعدی: {nextText}</span>
            <span>
              محفوظ: {percentLabel(securedPercent)}
              <small className="yg-preview-tag">پیش‌نمایش</small>
            </span>
          </div>
          {bossActive ? <div className="yg-tag">نانه سرما در تاریکی است</div> : null}
          {hud.bossWarning ? <div className="yg-tag yg-tag--warn">هشدار: حملهٔ علامت‌دار</div> : null}
        </div>

        {hint && !paused && !ended ? (
          <div className="yg-hint" role="status">
            {coarse
              ? 'با انگشت نشانه بگیرید؛ شلیک خودکار است. دکمهٔ بمب را جداگانه بزنید.'
              : 'با ماوس نشانه بگیرید و کلیک کنید و نگه دارید تا شلیک شود. B بمب، P مکث.'}
          </div>
        ) : null}

        {banner ? (
          <div className="yg-banner" role="status" aria-live="polite">
            {banner}
          </div>
        ) : null}

        {paused && !ended ? (
          <div className="yg-overlay">
            <div className="yg-card">
              <h2 className="yg-title">مکث</h2>
              <p>بازی متوقف شده است. وقتی آماده بودی ادامه بده.</p>
              <div className="yg-actions">
                <button type="button" className="yg-btn yg-btn--primary" onClick={togglePause}>
                  ادامه
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {ended ? (
          <div className="yg-overlay">
            <EndCard summary={ended} priorBestPercent={priorBestPercent} onRetry={onRetry} />
          </div>
        ) : null}
      </div>

      <div className="yg-controls">
        <button
          type="button"
          className="yg-bomb"
          onPointerDown={onBombPress}
          disabled={!hud.bombReady || paused || Boolean(ended)}
          aria-label={hud.bombUnlocked ? `بمب هندوانه، شارژ ${toFa(hud.bombCharge)} از ${toFa(4)}` : 'بمب هندوانه از مرحلهٔ ۳ باز می‌شود'}
        >
          <span className="yg-bomb-label">بمب</span>
          <span className="yg-bomb-charge">{hud.bombUnlocked ? `${toFa(hud.bombCharge)}/${toFa(4)}` : 'قفل'}</span>
        </button>
      </div>
    </section>
  );
}
