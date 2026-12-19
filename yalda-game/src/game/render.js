// Canvas renderer. Reads the run state and draws it in arena units (1000 x 600).
// Never mutates the run. Drawing is cheap enough for low-end phones: no images, no filters.

import { ARENA, KORSI, BOSS, SHOT_RADIUS, ICE_RADIUS, SPAWN_WARNING_TICKS } from './sim.js';
import { LEVEL_TICKS, VICTORY_TICK } from './levels.js';

const SKY_TOP = '#0b1426';
const SKY_BOTTOM = '#1d2f52';
const SNOW = '#e9f2ff';
const SNOW_SHADE = '#c9dbf2';
const CRIMSON = '#b3243a';
const POMEGRANATE = '#8e1b3a';
const GOLD = '#e8c15a';
const COPPER = '#c86b3c';
const GREEN = '#2f7d3c';

const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 191 + 37) % ARENA.width,
  y: (i * 97 + 23) % 300,
  r: 0.7 + ((i * 13) % 5) * 0.25,
}));

function drawBackground(ctx, tick) {
  const grad = ctx.createLinearGradient(0, 0, 0, ARENA.height);
  grad.addColorStop(0, SKY_TOP);
  grad.addColorStop(1, SKY_BOTTOM);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, ARENA.width, ARENA.height);

  const dawn = Math.min(1, tick / VICTORY_TICK);
  if (dawn > 0) {
    const glow = ctx.createLinearGradient(0, 300, 0, ARENA.height);
    glow.addColorStop(0, 'rgba(255,170,90,0)');
    glow.addColorStop(1, `rgba(255,160,80,${(0.05 + dawn * 0.45).toFixed(3)})`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 300, ARENA.width, 300);
  }

  ctx.fillStyle = '#f7f1dc';
  for (const star of STARS) {
    const twinkle = 0.55 + 0.45 * Math.sin((tick + star.x) / 25);
    ctx.globalAlpha = (1 - dawn) * twinkle;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Snowy ground and a faint window frame in the back wall.
  ctx.fillStyle = SNOW_SHADE;
  ctx.beginPath();
  ctx.ellipse(500, 520, 620, 130, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = SNOW;
  ctx.beginPath();
  ctx.ellipse(500, 540, 560, 96, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(232,193,90,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(70, 130, 150, 120);
  ctx.beginPath();
  ctx.moveTo(145, 130);
  ctx.lineTo(145, 250);
  ctx.moveTo(70, 190);
  ctx.lineTo(220, 190);
  ctx.stroke();
}

function drawSnow(ctx, tick) {
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 70; i += 1) {
    const speed = 0.4 + (i % 4) * 0.25;
    const x = (i * 149 + tick * speed * 0.6) % ARENA.width;
    const y = (i * 71 + tick * speed) % ARENA.height;
    ctx.beginPath();
    ctx.arc(x, y, 1.6 + (i % 3) * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawKorsi(ctx, tick, state) {
  const { x, y } = KORSI;
  // Grandmother sits behind the table.
  ctx.fillStyle = '#5b2a5e';
  ctx.beginPath();
  ctx.moveTo(x - 36, y - 30);
  ctx.lineTo(x + 36, y - 30);
  ctx.lineTo(x + 46, y + 10);
  ctx.lineTo(x - 46, y + 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e2b28c';
  ctx.beginPath();
  ctx.arc(x, y - 52, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4f4f4';
  ctx.beginPath();
  ctx.arc(x, y - 58, 25, Math.PI, 0);
  ctx.lineTo(x + 24, y - 40);
  ctx.lineTo(x - 24, y - 40);
  ctx.closePath();
  ctx.fill();

  // Korsi blanket and low table.
  const blink = tick < state.immuneUntil && Math.floor(tick / 6) % 2 === 0;
  ctx.fillStyle = blink ? '#f2a0a0' : CRIMSON;
  ctx.fillRect(x - 130, y + 2, 260, 58);
  ctx.fillStyle = GOLD;
  ctx.fillRect(x - 130, y + 2, 260, 6);
  ctx.fillRect(x - 130, y + 54, 260, 6);
  ctx.fillStyle = '#7d1628';
  ctx.fillRect(x - 96, y - 6, 192, 12);

  // Samovar (left) and pomegranates (right).
  ctx.fillStyle = COPPER;
  ctx.beginPath();
  ctx.ellipse(x - 120, y - 22, 22, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 128, y - 56, 16, 6);
  ctx.fillStyle = '#7a3b1d';
  ctx.fillRect(x - 124, y - 58, 8, 10);
  ctx.fillStyle = POMEGRANATE;
  for (const [dx, dy] of [[100, -10], [116, -20], [112, 2]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.arc(x + 108, y - 26, 4, 0, Math.PI * 2);
  ctx.fill();

  if (tick < state.shieldUntil) {
    ctx.strokeStyle = `rgba(232,193,90,${(0.55 + 0.25 * Math.sin(tick / 6)).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y - 10, 92, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawEdgeWarnings(ctx, tick, pending) {
  for (const entry of pending) {
    const remaining = entry.at - tick;
    if (remaining > SPAWN_WARNING_TICKS || remaining < 0) continue;
    const pulse = Math.floor(tick / 5) % 2 === 0;
    const x = entry.side === 'left' ? 10 : ARENA.width - 10;
    const dir = entry.side === 'left' ? 1 : -1;
    ctx.fillStyle = pulse ? '#ff8a4c' : 'rgba(255,138,76,0.35)';
    ctx.beginPath();
    ctx.moveTo(x, entry.y - 14);
    ctx.lineTo(x + dir * 22, entry.y);
    ctx.lineTo(x, entry.y + 14);
    ctx.closePath();
    ctx.fill();
  }
}

function drawSnowman(ctx, e) {
  ctx.fillStyle = e.flash > 0 ? '#ffd1d1' : '#ffffff';
  ctx.beginPath();
  ctx.arc(e.x, e.y + 8, 18, 0, Math.PI * 2);
  ctx.arc(e.x, e.y - 14, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff9a2e';
  ctx.beginPath();
  ctx.moveTo(e.x + 12, e.y - 14);
  ctx.lineTo(e.x + 24, e.y - 12);
  ctx.lineTo(e.x + 12, e.y - 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1b1b2a';
  ctx.fillRect(e.x - 6, e.y - 18, 3, 3);
}

function drawRunner(ctx, e) {
  ctx.strokeStyle = 'rgba(180,220,255,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(e.x + 16, e.y - 8);
  ctx.lineTo(e.x + 34, e.y - 8);
  ctx.moveTo(e.x + 14, e.y + 4);
  ctx.lineTo(e.x + 30, e.y + 4);
  ctx.stroke();
  ctx.fillStyle = e.flash > 0 ? '#ffd1d1' : '#3a5fa0';
  ctx.beginPath();
  ctx.arc(e.x, e.y, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f6e6c9';
  ctx.beginPath();
  ctx.arc(e.x + 3, e.y - 4, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawArmored(ctx, e) {
  ctx.fillStyle = e.flash > 0 ? '#ffd1d1' : '#8fa3bf';
  ctx.beginPath();
  ctx.arc(e.x, e.y, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4d6284';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(e.x, e.y, 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#e8eef8';
  ctx.font = '700 12px Vazirmatn, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(e.hp), e.x, e.y);
}

function drawSpirit(ctx, e, tick) {
  const windup = e.phase === 'windup';
  if (windup) {
    const pulse = 26 + 6 * Math.sin(tick / 3);
    ctx.strokeStyle = 'rgba(255,120,200,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(e.x, e.y, pulse, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = e.flash > 0 ? '#ffd1d1' : windup ? '#e46bd0' : 'rgba(150,230,230,0.9)';
  ctx.beginPath();
  ctx.ellipse(e.x, e.y - 4, 16, 20, 0, Math.PI, 0);
  ctx.lineTo(e.x + 16, e.y + 14);
  ctx.lineTo(e.x + 8, e.y + 8);
  ctx.lineTo(e.x, e.y + 16);
  ctx.lineTo(e.x - 8, e.y + 8);
  ctx.lineTo(e.x - 16, e.y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1b1b2a';
  ctx.fillRect(e.x - 7, e.y - 6, 3, 3);
  ctx.fillRect(e.x + 4, e.y - 6, 3, 3);
}

function drawThrower(ctx, e, tick) {
  ctx.fillStyle = e.flash > 0 ? '#ffd1d1' : '#2c6fa3';
  ctx.fillRect(e.x - 14, e.y - 10, 28, 36);
  ctx.fillStyle = '#d7f1ff';
  ctx.beginPath();
  ctx.arc(e.x, e.y - 18, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2c6fa3';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(e.x + 12, e.y);
  ctx.lineTo(e.x + 26, e.y - 8 + Math.sin(tick / 10) * 2);
  ctx.stroke();
}

function drawEnemy(ctx, e, tick) {
  switch (e.kind) {
    case 'snowman': return drawSnowman(ctx, e);
    case 'runner': return drawRunner(ctx, e);
    case 'armored': return drawArmored(ctx, e);
    case 'spirit': return drawSpirit(ctx, e, tick);
    case 'thrower': return drawThrower(ctx, e, tick);
    default: return undefined;
  }
}

function drawBoss(ctx, tick, warning) {
  const { x, y } = BOSS;
  ctx.fillStyle = '#2b1d3a';
  ctx.beginPath();
  ctx.moveTo(x - 40, y + 60);
  ctx.lineTo(x - 26, y - 10);
  ctx.lineTo(x + 26, y - 10);
  ctx.lineTo(x + 40, y + 60);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e0f0';
  ctx.beginPath();
  ctx.arc(x, y - 18, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b1b2a';
  ctx.fillRect(x - 10, y - 22, 4, 4);
  ctx.fillRect(x + 6, y - 22, 4, 4);
  if (warning) {
    ctx.strokeStyle = `rgba(255,70,90,${(0.6 + 0.4 * Math.sin(tick / 4)).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(x, y, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawShots(ctx, shots) {
  for (const shot of shots) {
    ctx.fillStyle = POMEGRANATE;
    ctx.beginPath();
    ctx.ellipse(shot.x, shot.y, SHOT_RADIUS * 0.7, SHOT_RADIUS, Math.atan2(shot.vy, shot.vx) + Math.PI / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd6dd';
    ctx.beginPath();
    ctx.arc(shot.x - 1, shot.y - 2, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawIce(ctx, shots) {
  for (const ice of shots) {
    ctx.fillStyle = '#9be7ff';
    ctx.beginPath();
    ctx.moveTo(ice.x, ice.y - ICE_RADIUS);
    ctx.lineTo(ice.x + ICE_RADIUS, ice.y);
    ctx.lineTo(ice.x, ice.y + ICE_RADIUS);
    ctx.lineTo(ice.x - ICE_RADIUS, ice.y);
    ctx.closePath();
    ctx.fill();
  }
}

function drawCrosshair(ctx, aim) {
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(aim.x, aim.y, 14, 0, Math.PI * 2);
  ctx.moveTo(aim.x - 22, aim.y);
  ctx.lineTo(aim.x - 8, aim.y);
  ctx.moveTo(aim.x + 8, aim.y);
  ctx.lineTo(aim.x + 22, aim.y);
  ctx.moveTo(aim.x, aim.y - 22);
  ctx.lineTo(aim.x, aim.y - 8);
  ctx.moveTo(aim.x, aim.y + 8);
  ctx.lineTo(aim.x, aim.y + 22);
  ctx.stroke();
}

function drawEvents(ctx, events) {
  for (const event of events) {
    if (event.type === 'kill') {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 6; i += 1) {
        const angle = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(event.x + Math.cos(angle) * 14, event.y + Math.sin(angle) * 14, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (event.type === 'bomb') {
      ctx.fillStyle = 'rgba(63,143,74,0.35)';
      ctx.beginPath();
      ctx.arc(KORSI.x, KORSI.y - 40, 360, 0, Math.PI * 2);
      ctx.fill();
    } else if (event.type === 'block') {
      ctx.strokeStyle = 'rgba(232,193,90,0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(KORSI.x, KORSI.y - 10, 80, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

/**
 * Draws one frame. `aim` is the current crosshair position in arena units.
 * The caller must set the transform so one unit equals one CSS pixel at the logical size.
 */
export function renderFrame(ctx, state, aim) {
  const tick = state.tick;
  ctx.save();
  ctx.clearRect(0, 0, ARENA.width, ARENA.height);
  drawBackground(ctx, tick);
  drawSnow(ctx, tick);
  if (tick >= (BOSS.level - 1) * LEVEL_TICKS) drawBoss(ctx, tick, tick < state.bossWarnUntil);
  drawKorsi(ctx, tick, state);
  drawEdgeWarnings(ctx, tick, state.pending);
  for (const enemy of state.enemies) drawEnemy(ctx, enemy, tick);
  drawIce(ctx, state.iceShots);
  drawShots(ctx, state.shots);
  drawEvents(ctx, state.events);
  if (state.flashUntil > tick) {
    ctx.fillStyle = 'rgba(179,36,58,0.22)';
    ctx.fillRect(0, 0, ARENA.width, ARENA.height);
  }
  if (state.status === 'running' && aim) drawCrosshair(ctx, aim);
  ctx.restore();
}
