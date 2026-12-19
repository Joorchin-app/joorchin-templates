// Deterministic fixed-step simulation for the Yalda defence game.
// Rules only: no DOM, no clock, no Math.random. Same seed + same inputs => same run.
// Positions are floats in arena units (1000 x 600); time is an integer tick count.

import {
  LEVELS,
  LEVEL_TICKS,
  TICK_HZ,
  VICTORY_TICK,
  MAX_LEVEL,
  FIRST_REWARD_LEVEL,
  levelAtTick,
  rewardForLevel,
} from './levels.js';

export const ARENA = Object.freeze({ width: 1000, height: 600 });
export const KORSI = Object.freeze({ x: 500, y: 430, contactRadius: 62, muzzleOffsetY: -44 });
export const START_HEARTS = 5;
export const IMMUNITY_TICKS = 60;
export const FIRST_SPAWN_TICKS = 60;
export const SPAWN_WARNING_TICKS = 30;
export const FOLLOWER_DELAY_TICKS = 20;
export const EDGE_LEFT_X = -30;
export const EDGE_RIGHT_X = 1030;
export const LANE_TOP = 170;
export const LANE_SPAN = 190;
export const BOMB_COST = 4;
export const BOMB_UNLOCK_LEVEL = FIRST_REWARD_LEVEL;
export const FIRE_COOLDOWN_TICKS = 18;
export const DOUBLE_FIRE_COOLDOWN_TICKS = 9;
export const SHOT_SPEED = 14;
export const SHOT_LIFE_TICKS = 80;
export const SHOT_RADIUS = 8;
export const MAX_LIVE_SHOTS = 24;
export const ICE_RADIUS = 9;
export const ICE_LIFE_TICKS = 260;
export const BLESSING_TICKS = 600;
export const SHIELD_TICKS = 360;
export const BLESSING_LEVELS = Object.freeze([6, 9]);
export const BLESSING_KINDS = Object.freeze(['double', 'shield', 'heal']);
export const BOSS = Object.freeze({
  x: 500,
  y: 90,
  level: 10,
  signalOffsets: Object.freeze([120, 420, 720]),
  warnTicks: 60,
  volleyAngles: Object.freeze([-0.42, -0.21, 0, 0.21, 0.42]),
  shotSpeed: 6,
});

export const ENEMY_KINDS = Object.freeze({
  snowman: Object.freeze({ hp: 1, speed: 1.8, radius: 24 }),
  runner: Object.freeze({ hp: 1, speed: 2.8, radius: 20 }),
  armored: Object.freeze({ hp: 3, speed: 1.1, radius: 28 }),
  spirit: Object.freeze({ hp: 1, speed: 2.9, radius: 20, stopDistance: 300, windupTicks: 45, dashSpeed: 6.2 }),
  thrower: Object.freeze({ hp: 2, speed: 1.2, radius: 26, stopDistance: 300, firstShotTicks: 60, fireEvery: 150, shotSpeed: 6 }),
});

// Wave tables: one row per level. Spawn interval is in ticks (120 ticks = two seconds on level 1).
const WAVES = Object.freeze({
  1: { interval: 120, sides: ['left'], kinds: { snowman: 1 }, group: 1 },
  2: { interval: 110, sides: ['left', 'right'], alternate: true, kinds: { snowman: 1 }, group: 1 },
  3: { interval: 95, sides: ['left', 'right'], kinds: { snowman: 1 }, group: 2 },
  4: { interval: 85, sides: ['left', 'right'], kinds: { snowman: 2, spirit: 1 }, group: 1 },
  5: { interval: 90, sides: ['left', 'right'], kinds: { snowman: 2, armored: 1 }, group: 1 },
  6: { interval: 75, sides: ['left', 'right'], kinds: { snowman: 2, armored: 1, spirit: 1, runner: 1 }, group: 1 },
  7: { interval: 70, sides: ['left', 'right'], alternate: true, kinds: { runner: 2, spirit: 1, snowman: 1 }, group: 1 },
  8: { interval: 70, sides: ['left', 'right'], kinds: { thrower: 1, spirit: 1, runner: 1 }, group: 1 },
  9: { interval: 65, sides: ['left', 'right'], kinds: { armored: 1, snowman: 1 }, group: 1, followers: { armored: 'runner' } },
  10: { interval: 60, sides: ['left', 'right'], kinds: { runner: 2, thrower: 1, snowman: 1, spirit: 1 }, group: 1 },
  11: { interval: 50, sides: ['left', 'right'], kinds: { snowman: 1, runner: 2, armored: 1, spirit: 1, thrower: 1 }, group: 2 },
});

// xorshift32: small, fast, fully deterministic. State lives on the run object.
function nextU32(state) {
  let x = state.rng | 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  state.rng = x >>> 0;
  return state.rng;
}

function randomUnit(state) {
  return nextU32(state) / 4294967296;
}

function randomInt(state, n) {
  return Math.floor(randomUnit(state) * n);
}

function unit(dx, dy) {
  const length = Math.hypot(dx, dy);
  if (length < 1e-9) return { x: 0, y: 0 };
  return { x: dx / length, y: dy / length };
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Creates a fresh run. `seed` is any integer; the same seed replays the same waves and blessings.
 */
export function createRun({ seed = 1 } = {}) {
  const normalized = (seed >>> 0) || 0x9e3779b9;
  return {
    seed: normalized,
    rng: normalized,
    tick: 0,
    status: 'running',
    endedTick: null,
    hearts: START_HEARTS,
    kills: 0,
    highestLevel: 1,
    entries: [{ level: 1, tick: 0, rewardPercent: rewardForLevel(1) }],
    blessings: [],
    aim: { x: KORSI.x, y: 200 },
    cooldown: 0,
    nextId: 1,
    enemies: [],
    shots: [],
    iceShots: [],
    pending: [],
    spawnTimer: FIRST_SPAWN_TICKS,
    sideToggle: 0,
    immuneUntil: 0,
    shieldUntil: 0,
    doubleUntil: 0,
    flashUntil: 0,
    bombCharge: 0,
    bombsUsed: 0,
    bossWarnUntil: 0,
    events: [],
  };
}

function pushEvent(state, type, x = KORSI.x, y = KORSI.y) {
  state.events.push({ type, x, y, tick: state.tick });
}

function recordKill(state, x, y) {
  state.kills += 1;
  state.bombCharge = Math.min(BOMB_COST, state.bombCharge + 1);
  pushEvent(state, 'kill', x, y);
}

function takeHit(state) {
  if (state.tick < state.shieldUntil || state.tick < state.immuneUntil) {
    pushEvent(state, 'block');
    return;
  }
  state.hearts -= 1;
  state.immuneUntil = state.tick + IMMUNITY_TICKS;
  state.flashUntil = state.tick + 20;
  pushEvent(state, 'hit');
}

function fireIce(state, x, y, speed) {
  const aimAt = unit(KORSI.x - x, KORSI.y - y);
  state.iceShots.push({
    id: state.nextId++,
    x,
    y,
    vx: aimAt.x * speed,
    vy: aimAt.y * speed,
    life: ICE_LIFE_TICKS,
  });
}

function fireShot(state) {
  const muzzleX = KORSI.x;
  const muzzleY = KORSI.y + KORSI.muzzleOffsetY;
  const aimAt = unit(state.aim.x - muzzleX, state.aim.y - muzzleY);
  const direction = aimAt.x === 0 && aimAt.y === 0 ? { x: 0, y: -1 } : aimAt;
  state.shots.push({
    id: state.nextId++,
    x: muzzleX,
    y: muzzleY,
    vx: direction.x * SHOT_SPEED,
    vy: direction.y * SHOT_SPEED,
    life: SHOT_LIFE_TICKS,
  });
  if (state.shots.length > MAX_LIVE_SHOTS) state.shots.shift();
}

function detonate(state) {
  state.bombsUsed += 1;
  pushEvent(state, 'bomb');
  state.iceShots = [];
  const survivors = [];
  for (const enemy of state.enemies) {
    if (enemy.kind === 'armored') {
      enemy.hp -= 1;
      enemy.flash = 8;
      if (enemy.hp > 0) {
        survivors.push(enemy);
        continue;
      }
    }
    recordKill(state, enemy.x, enemy.y);
  }
  state.enemies = survivors;
  // Charge is spent once per bomb; kills made by this blast do not refill it.
  state.bombCharge = 0;
}

function spawnEnemy(state, entry) {
  const def = ENEMY_KINDS[entry.kind];
  const x = entry.side === 'left' ? EDGE_LEFT_X : EDGE_RIGHT_X;
  state.enemies.push({
    id: state.nextId++,
    kind: entry.kind,
    x,
    y: entry.y,
    hp: def.hp,
    phase: 'walk',
    timer: 0,
    dirX: 0,
    dirY: 0,
    flash: 0,
  });
}

function pickKind(state, kinds) {
  const entries = Object.entries(kinds);
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = randomInt(state, total);
  for (const [kind, weight] of entries) {
    if (roll < weight) return kind;
    roll -= weight;
  }
  return entries[entries.length - 1][0];
}

function scheduleWave(state, level) {
  const wave = WAVES[level];
  const at = state.tick + SPAWN_WARNING_TICKS;
  for (let i = 0; i < wave.group; i += 1) {
    let side;
    if (wave.alternate) {
      state.sideToggle ^= 1;
      side = wave.sides[state.sideToggle];
    } else {
      side = wave.sides[randomInt(state, wave.sides.length)];
    }
    const y = LANE_TOP + randomInt(state, LANE_SPAN);
    const kind = pickKind(state, wave.kinds);
    state.pending.push({ at: at + i * 12, side, y, kind });
    const follower = wave.followers?.[kind];
    if (follower) {
      state.pending.push({ at: at + i * 12 + FOLLOWER_DELAY_TICKS, side, y, kind: follower });
    }
  }
}

function moveToward(enemy, speed) {
  const toward = unit(KORSI.x - enemy.x, KORSI.y - enemy.y);
  enemy.x += toward.x * speed;
  enemy.y += toward.y * speed;
}

function updateEnemy(state, enemy) {
  const def = ENEMY_KINDS[enemy.kind];
  const distance = Math.hypot(KORSI.x - enemy.x, KORSI.y - enemy.y);
  if (enemy.flash > 0) enemy.flash -= 1;

  if (enemy.kind === 'spirit') {
    if (enemy.phase === 'walk') {
      if (distance <= def.stopDistance) {
        enemy.phase = 'windup';
        enemy.timer = def.windupTicks;
      } else {
        moveToward(enemy, def.speed);
      }
    } else if (enemy.phase === 'windup') {
      enemy.timer -= 1;
      if (enemy.timer <= 0) {
        enemy.phase = 'dash';
        const direction = unit(KORSI.x - enemy.x, KORSI.y - enemy.y);
        enemy.dirX = direction.x;
        enemy.dirY = direction.y;
      }
    } else {
      enemy.x += enemy.dirX * def.dashSpeed;
      enemy.y += enemy.dirY * def.dashSpeed;
    }
  } else if (enemy.kind === 'thrower') {
    if (enemy.phase === 'walk') {
      if (distance <= def.stopDistance) {
        enemy.phase = 'hold';
        enemy.timer = def.firstShotTicks;
      } else {
        moveToward(enemy, def.speed);
      }
    } else {
      enemy.timer -= 1;
      if (enemy.timer <= 0) {
        fireIce(state, enemy.x, enemy.y, def.shotSpeed);
        enemy.timer = def.fireEvery;
      }
    }
  } else {
    moveToward(enemy, def.speed);
  }

  return Math.hypot(KORSI.x - enemy.x, KORSI.y - enemy.y) < KORSI.contactRadius + def.radius;
}

function advanceShots(state) {
  const liveShots = [];
  for (const shot of state.shots) {
    shot.x += shot.vx;
    shot.y += shot.vy;
    shot.life -= 1;
    if (shot.life <= 0 || shot.x < -40 || shot.x > ARENA.width + 40 || shot.y < -40) continue;

    let consumed = false;
    for (const ice of state.iceShots) {
      if (ice.dead) continue;
      if (Math.hypot(ice.x - shot.x, ice.y - shot.y) < SHOT_RADIUS + ICE_RADIUS) {
        ice.dead = true;
        pushEvent(state, 'intercept', ice.x, ice.y);
        consumed = true;
        break;
      }
    }
    if (!consumed) {
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        const radius = ENEMY_KINDS[enemy.kind].radius;
        if (Math.hypot(enemy.x - shot.x, enemy.y - shot.y) < SHOT_RADIUS + radius) {
          enemy.hp -= 1;
          enemy.flash = 8;
          consumed = true;
          if (enemy.hp <= 0) {
            enemy.dead = true;
            recordKill(state, enemy.x, enemy.y);
          } else {
            pushEvent(state, 'armor', enemy.x, enemy.y);
          }
          break;
        }
      }
    }
    if (!consumed) liveShots.push(shot);
  }
  state.shots = liveShots;
  state.iceShots = state.iceShots.filter((ice) => !ice.dead);
  state.enemies = state.enemies.filter((enemy) => !enemy.dead);
}

function advanceIce(state) {
  const live = [];
  for (const ice of state.iceShots) {
    ice.x += ice.vx;
    ice.y += ice.vy;
    ice.life -= 1;
    if (ice.life <= 0 || ice.x < -60 || ice.x > ARENA.width + 60 || ice.y > ARENA.height + 60) continue;
    if (Math.hypot(KORSI.x - ice.x, KORSI.y - ice.y) < KORSI.contactRadius + ICE_RADIUS) {
      takeHit(state);
      continue;
    }
    live.push(ice);
  }
  state.iceShots = live;
}

function advanceEnemies(state) {
  const survivors = [];
  for (const enemy of state.enemies) {
    if (updateEnemy(state, enemy)) {
      takeHit(state);
      continue;
    }
    survivors.push(enemy);
  }
  state.enemies = survivors;
}

function advanceBoss(state, tick) {
  const bossStart = (BOSS.level - 1) * LEVEL_TICKS;
  if (tick < bossStart) return;
  const relative = tick - bossStart;
  if (BOSS.signalOffsets.includes(relative)) {
    state.bossWarnUntil = tick + BOSS.warnTicks;
    pushEvent(state, 'signal', BOSS.x, BOSS.y);
  }
  for (const offset of BOSS.signalOffsets) {
    if (relative === offset + BOSS.warnTicks) {
      const base = unit(KORSI.x - BOSS.x, KORSI.y - BOSS.y);
      const baseAngle = Math.atan2(base.y, base.x);
      for (const spread of BOSS.volleyAngles) {
        const angle = baseAngle + spread;
        state.iceShots.push({
          id: state.nextId++,
          x: BOSS.x,
          y: BOSS.y,
          vx: Math.cos(angle) * BOSS.shotSpeed,
          vy: Math.sin(angle) * BOSS.shotSpeed,
          life: ICE_LIFE_TICKS,
        });
      }
    }
  }
}

function spawnPending(state) {
  const due = [];
  const waiting = [];
  for (const entry of state.pending) {
    if (entry.at <= state.tick) due.push(entry);
    else waiting.push(entry);
  }
  state.pending = waiting;
  for (const entry of due) spawnEnemy(state, entry);
}

function grantBlessing(state, level) {
  const roll = randomInt(state, BLESSING_KINDS.length);
  let kind = BLESSING_KINDS[roll];
  // Never spend a heart on a full bar; fall back to the shield instead.
  if (kind === 'heal' && state.hearts >= START_HEARTS) kind = 'shield';
  if (kind === 'double') state.doubleUntil = state.tick + BLESSING_TICKS;
  if (kind === 'shield') state.shieldUntil = state.tick + SHIELD_TICKS;
  if (kind === 'heal') state.hearts += 1;
  state.blessings.push({ level, kind, tick: state.tick });
  pushEvent(state, 'blessing');
}

function promoteLevels(state, tick) {
  const reached = levelAtTick(tick);
  while (state.highestLevel < reached) {
    state.highestLevel += 1;
    const level = state.highestLevel;
    state.entries.push({ level, tick, rewardPercent: rewardForLevel(level) });
    // Clear hostile projectiles during transitions.
    state.iceShots = [];
    pushEvent(state, 'enter');
    if (BLESSING_LEVELS.includes(level)) grantBlessing(state, level);
  }
}

/**
 * Advances the run by one fixed tick.
 * `input` is { aim: {x, y}, fire: boolean, bomb: boolean }. Missing fields keep their previous value.
 * Order within a tick: aim, bomb, fire, player shots, enemies, ice shots, boss, spawns,
 * damage-driven defeat, then level promotion, then the clock.
 */
export function step(state, input = {}) {
  if (state.status !== 'running') return state;
  state.events.length = 0;
  const tick = state.tick;

  if (input.aim) {
    state.aim = {
      x: clamp(input.aim.x, 0, ARENA.width),
      y: clamp(input.aim.y, 0, ARENA.height),
    };
  }

  const level = levelAtTick(tick);
  if (input.bomb && level >= BOMB_UNLOCK_LEVEL && state.bombCharge >= BOMB_COST) {
    detonate(state);
  }

  state.cooldown = Math.max(0, state.cooldown - 1);
  if (input.fire && state.cooldown === 0) {
    fireShot(state);
    state.cooldown = tick < state.doubleUntil ? DOUBLE_FIRE_COOLDOWN_TICKS : FIRE_COOLDOWN_TICKS;
  }

  advanceShots(state);
  advanceEnemies(state);
  advanceIce(state);
  advanceBoss(state, tick);
  spawnPending(state);

  state.spawnTimer -= 1;
  if (state.spawnTimer <= 0) {
    const wave = WAVES[level];
    scheduleWave(state, level);
    state.spawnTimer = wave.interval;
  }

  // Damage has already been applied above; defeat is decided before promotion on this tick.
  const defeated = state.hearts <= 0;
  promoteLevels(state, tick);
  if (defeated) {
    state.status = 'defeat';
    state.endedTick = tick;
    state.hearts = Math.max(0, state.hearts);
  }

  state.tick = tick + 1;
  if (state.status === 'running' && state.tick >= VICTORY_TICK) {
    state.status = 'victory';
    state.endedTick = state.tick;
  }
  return state;
}

/** Runs a whole sequence of inputs (one entry per tick). Used by tests and future verification. */
export function replay(seed, inputs) {
  const state = createRun({ seed });
  for (const input of inputs) {
    if (state.status !== 'running') break;
    step(state, input);
  }
  return state;
}

/** Ranking used for the leaderboard: victory, highest level, kills, remaining hearts. */
export function rankTuple(state) {
  return [state.status === 'victory' ? 1 : 0, state.highestLevel, state.kills, state.hearts];
}

/** Read-only view for the HUD and overlays. Never mutates the run. */
export function summarize(state) {
  const next = state.highestLevel < MAX_LEVEL ? LEVELS[state.highestLevel] : null;
  return {
    status: state.status,
    tick: state.tick,
    seconds: state.tick / TICK_HZ,
    endedSeconds: state.endedTick === null ? null : state.endedTick / TICK_HZ,
    level: state.highestLevel,
    levelName: LEVELS[state.highestLevel - 1].name,
    hearts: state.hearts,
    kills: state.kills,
    bombCharge: state.bombCharge,
    bombReady: state.highestLevel >= BOMB_UNLOCK_LEVEL && state.bombCharge >= BOMB_COST,
    bombUnlocked: state.highestLevel >= BOMB_UNLOCK_LEVEL,
    runRewardPercent: rewardForLevel(state.highestLevel),
    nextLevel: next ? next.level : null,
    nextLevelName: next ? next.name : null,
    nextLevelSeconds: next ? next.enterSeconds : null,
    nextRewardPercent: next ? next.rewardPercent : null,
    shielded: state.tick < state.shieldUntil,
    doubleFire: state.tick < state.doubleUntil,
    immune: state.tick < state.immuneUntil,
    bossWarning: state.tick < state.bossWarnUntil,
    blessings: state.blessings,
  };
}

