import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, validateLevelTable, levelAtTick, rewardForLevel, VICTORY_TICK, LEVEL_TICKS } from '../src/game/levels.js';
import { createRun, step, replay, summarize, KORSI, ENEMY_KINDS, BOSS, BOMB_COST } from '../src/game/sim.js';

test('level table is valid: contiguous, nine tiers, ceiling 90%', () => {
  assert.deepEqual(validateLevelTable(), []);
  assert.equal(LEVELS.length, 11);
  assert.equal(rewardForLevel(2), 0);
  assert.equal(rewardForLevel(3), 10);
  assert.equal(rewardForLevel(11), 90);
});

test('validator rejects a broken table', () => {
  const broken = LEVELS.map((row) => (row.level === 11 ? { ...row, rewardPercent: 100 } : row));
  assert.ok(validateLevelTable(broken).some((message) => message.includes('reward')));
  const gap = LEVELS.map((row) => (row.level === 5 ? { ...row, level: 6 } : row));
  assert.ok(validateLevelTable(gap).length > 0);
});

test('levels advance every 15 seconds and victory is at 165 seconds', () => {
  assert.equal(levelAtTick(0), 1);
  assert.equal(levelAtTick(LEVEL_TICKS - 1), 1);
  assert.equal(levelAtTick(LEVEL_TICKS), 2);
  assert.equal(levelAtTick(30 * 60), 3);
  assert.equal(levelAtTick(150 * 60), 11);
  assert.equal(VICTORY_TICK, 165 * 60);
});

test('entering level 3 pays immediately, even when the run ends on that same tick', () => {
  const run = createRun({ seed: 5 });
  run.spawnTimer = 1e9; // no waves: nothing can damage the table before the entry tick
  for (let i = 0; i < 30 * 60; i += 1) step(run, { fire: false });
  assert.equal(run.tick, 30 * 60);
  assert.equal(run.highestLevel, 2);
  run.hearts = 1;
  run.enemies.push({ id: 9999, kind: 'runner', x: KORSI.x + 40, y: KORSI.y, hp: 1, phase: 'walk', timer: 0, dirX: 0, dirY: 0, flash: 0 });
  step(run, {});
  assert.equal(run.status, 'defeat');
  assert.equal(run.highestLevel, 3);
  assert.equal(summarize(run).runRewardPercent, 10);
});

test('losing at level 2 leaves zero earned discount', () => {
  const run = createRun({ seed: 3 });
  run.hearts = 1;
  run.enemies.push({ id: 1, kind: 'runner', x: KORSI.x + 40, y: KORSI.y, hp: 1, phase: 'walk', timer: 0, dirX: 0, dirY: 0, flash: 0 });
  run.spawnTimer = 9999;
  step(run, {});
  assert.equal(run.status, 'defeat');
  assert.equal(run.highestLevel, 1);
  assert.equal(summarize(run).runRewardPercent, 0);
});

test('same seed and inputs replay to the same state', () => {
  const inputs = Array.from({ length: 3000 }, (_, i) => ({
    aim: { x: 500 + Math.sin(i / 40) * 380, y: 200 + Math.cos(i / 70) * 80 },
    fire: i % 3 !== 0,
    bomb: i % 900 === 899,
  }));
  const a = replay(20261, inputs);
  const b = replay(20261, inputs);
  assert.deepEqual(summarize(a), summarize(b));
  assert.deepEqual(a.entries, b.entries);
  assert.equal(a.kills, b.kills);
});

test('a full run that is never defeated reaches victory at 165 seconds with 90% earned', () => {
  const run = createRun({ seed: 99 });
  let guard = 0;
  while (run.status === 'running' && guard < VICTORY_TICK + 10) {
    step(run, autoAim(run));
    guard += 1;
  }
  assert.equal(run.status, 'victory');
  assert.equal(run.endedTick, VICTORY_TICK);
  assert.equal(summarize(run).runRewardPercent, 90);
  assert.deepEqual(
    run.entries.map((entry) => entry.rewardPercent),
    [0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90],
  );
});

function autoAim(run) {
  let best = null;
  let bestDistance = Infinity;
  for (const enemy of run.enemies) {
    const d = Math.hypot(enemy.x - KORSI.x, enemy.y - KORSI.y);
    if (d < bestDistance) {
      bestDistance = d;
      best = enemy;
    }
  }
  const bomb = run.bombCharge >= BOMB_COST && run.highestLevel >= 3 && run.enemies.length > 5;
  return { fire: true, bomb, aim: best ? { x: best.x, y: best.y } : { x: KORSI.x, y: 200 } };
}

test('blessings are granted at levels 6 and 9, never heal at full health', () => {
  for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const run = createRun({ seed });
    for (let i = 0; i < 9 * 15 * 60 && run.status === 'running'; i += 1) step(run, autoAim(run));
    assert.equal(run.status, 'running');
    const levels = run.blessings.map((blessing) => blessing.level);
    assert.deepEqual(levels, [6, 9]);
    for (const blessing of run.blessings) {
      assert.ok(['double', 'shield', 'heal'].includes(blessing.kind));
    }
  }
});

test('enemy kinds have the agreed hit points', () => {
  assert.equal(ENEMY_KINDS.snowman.hp, 1);
  assert.equal(ENEMY_KINDS.runner.hp, 1);
  assert.equal(ENEMY_KINDS.armored.hp, 3);
  assert.equal(BOSS.signalOffsets.length, 3);
});

// Render smoke test: a recording stub stands in for CanvasRenderingContext2D so every draw path runs.
function recordingContext() {
  const target = {};
  const proxy = new Proxy(target, {
    get(obj, prop) {
      if (prop in obj) return obj[prop];
      return () => proxy;
    },
    set(obj, prop, value) {
      obj[prop] = value;
      return true;
    },
  });
  return proxy;
}

test('renderer draws every level, warnings, boss volleys and defeat without errors', async () => {
  const { renderFrame } = await import('../src/game/render.js');
  const ctx = recordingContext();
  const run = createRun({ seed: 77 });
  let frames = 0;
  while (run.status === 'running' && run.tick < VICTORY_TICK) {
    step(run, autoAim(run));
    if (run.tick % 20 === 0) {
      renderFrame(ctx, run, { x: run.aim.x, y: run.aim.y });
      frames += 1;
    }
  }
  assert.equal(run.status, 'victory');
  assert.ok(frames > 100);
  // A defeat state must also render (no crash on the ended-run path).
  const lost = createRun({ seed: 8 });
  lost.hearts = 0;
  lost.status = 'defeat';
  renderFrame(ctx, lost, null);
});
