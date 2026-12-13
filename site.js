import { createTimer, tick, toggleTimer, startIceBath, formatTime } from './timer.js';

let timer = createTimer();
const countdown = document.querySelector('#countdown');
const message = document.querySelector('#timer-message');
const start = document.querySelector('#timer-start');
const reset = document.querySelector('#timer-reset');
const ice = document.querySelector('#timer-ice');
const recipeLink = document.querySelector('#timer-recipe-link');
const presets = [...document.querySelectorAll('[data-preset]')];

function render() {
  countdown.textContent = formatTime(timer.remaining);
  document.title = timer.status === 'ready' ? 'Egg, exactly. — A timer for every kind of day.' : `${formatTime(timer.remaining)} — Egg, exactly.`;
  for (const button of presets) {
    button.setAttribute('aria-pressed', String(button.dataset.preset === timer.preset));
    button.disabled = timer.status !== 'ready';
  }
  const isIce = timer.phase === 'ice';
  const messages = {
    ready: 'Lower your eggs into boiling water, then start.',
    running: isIce ? 'Cooling down. Two minutes in ice water.' : 'A gentle boil. A little patience.',
    paused: 'Timer paused — not the cooking or cooling!',
    done: isIce ? 'All done. Peel, season, enjoy!' : 'Eggs ready! Transfer them to ice water, then start the ice bath.'
  };
  // Only update the live region on state changes, not every second.
  if (message.textContent !== messages[timer.status]) message.textContent = messages[timer.status];
  start.hidden = timer.status === 'done';
  start.textContent = timer.status === 'running' ? 'Pause timer' : timer.status === 'paused' ? 'Resume timer' : 'Start cooking →';
  reset.hidden = timer.status === 'ready';
  reset.textContent = timer.status === 'done' && isIce ? 'Cook another' : 'Reset';
  ice.hidden = !(timer.status === 'done' && !isIce);
  if (recipeLink) {
    recipeLink.href = `#recipes-${timer.preset}`;
    recipeLink.textContent = `Ideas for ${timer.preset} eggs ↓`;
  }
}

presets.forEach(button => button.addEventListener('click', () => {
  if (timer.status !== 'ready') return;
  timer = createTimer(button.dataset.preset);
  render();
}));
start.addEventListener('click', () => { timer = toggleTimer(timer, Date.now()); render(); });
reset.addEventListener('click', () => { timer = createTimer(timer.preset); render(); start.focus({ preventScroll: true }); });
ice.addEventListener('click', () => { timer = startIceBath(timer, Date.now()); render(); start.focus({ preventScroll: true }); });
function update() {
  const previous = timer.status;
  const wasOnStart = document.activeElement === start;
  timer = tick(timer, Date.now());
  render();
  if (wasOnStart && previous !== 'done' && timer.status === 'done') (timer.phase === 'cook' ? ice : reset).focus({ preventScroll: true });
}
setInterval(update, 250);
document.addEventListener('visibilitychange', update);
render();
