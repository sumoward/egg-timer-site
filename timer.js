export const PRESETS = Object.freeze({ soft: 360, medium: 480, hard: 660 });
export const ICE_SECONDS = 120;

export function createTimer(preset = 'soft') {
  if (!Object.hasOwn(PRESETS, preset)) throw new Error('Unknown preset');
  return { preset, phase: 'cook', status: 'ready', remaining: PRESETS[preset], deadline: null };
}

export function remainingSeconds(timer, now) {
  return timer.status === 'running' ? Math.max(0, Math.ceil((timer.deadline - now) / 1000)) : timer.remaining;
}

export function tick(timer, now) {
  if (timer.status !== 'running') return timer;
  const remaining = remainingSeconds(timer, now);
  return { ...timer, remaining, ...(remaining === 0 ? { status: 'done', deadline: null } : {}) };
}

export function toggleTimer(timer, now) {
  timer = tick(timer, now);
  if (timer.status === 'done') return timer;
  if (timer.status === 'running') return { ...timer, status: 'paused', deadline: null };
  return { ...timer, status: 'running', deadline: now + timer.remaining * 1000 };
}

export function startIceBath(timer, now) {
  if (timer.phase !== 'cook' || timer.status !== 'done') return timer;
  return { ...timer, phase: 'ice', status: 'running', remaining: ICE_SECONDS, deadline: now + ICE_SECONDS * 1000 };
}

export function formatTime(seconds) {
  return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
}
