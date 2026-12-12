import test from 'node:test';
import assert from 'node:assert/strict';
import { createTimer, toggleTimer, tick, startIceBath, formatTime, PRESETS } from '../timer.js';

test('all apps share the 6 / 8 / 11 minute method', () => {
  assert.deepEqual(PRESETS, { soft: 360, medium: 480, hard: 660 });
  assert.equal(formatTime(createTimer('hard').remaining), '11:00');
  assert.throws(() => createTimer('unknown'));
});
test('a delayed browser tick uses the deadline rather than losing time', () => {
  const timer = toggleTimer(createTimer(), 1000);
  assert.equal(tick(timer, 61000).remaining, 300);
  const done = tick(timer, 900000);
  assert.equal(done.status, 'done');
  assert.equal(done.remaining, 0);
  assert.equal(toggleTimer(done, 900001).status, 'done');
});
test('pause captures the remaining seconds and resume sets a new deadline', () => {
  const paused = toggleTimer(toggleTimer(createTimer('medium'), 1000), 31000);
  assert.equal(paused.status, 'paused');
  assert.equal(paused.remaining, 450);
  assert.equal(tick(paused, 999999).remaining, 450);
  const resumed = toggleTimer(paused, 1000000);
  assert.equal(tick(resumed, 1005000).remaining, 445);
});
test('the separate two-minute ice bath can only start after cooking completes', () => {
  const ready = createTimer();
  assert.deepEqual(startIceBath(ready, 0), ready);
  const cooked = tick(toggleTimer(ready, 0), 360000);
  const ice = startIceBath(cooked, 400000);
  assert.equal(ice.phase, 'ice');
  assert.equal(ice.remaining, 120);
  assert.equal(tick(ice, 519999).remaining, 1);
  assert.equal(tick(ice, 520000).status, 'done');
  assert.deepEqual(startIceBath(ice, 400001), ice);
});
test('clicking pause at the deadline completes cooking rather than freezing at zero', () => {
  const timer = toggleTimer(createTimer(), 0);
  assert.equal(toggleTimer(timer, 360000).status, 'done');
});
