// Shared helpers for the scroll-driven animations.
// The scroll sets the pace: each animated section maps its scroll position to a progress
// value between 0 and 1. Scrolling back up plays it in reverse; stopping freezes it.

export const motionEnabled = () => document.documentElement.classList.contains('js-motion');

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progress of `t` inside the window [start, end], clamped to 0..1. */
export const range = (t: number, start: number, end: number) => clamp((t - start) / (end - start));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

type Updater = () => void;
const updaters = new Set<Updater>();
let queued = false;

const run = () => {
  queued = false;
  updaters.forEach((fn) => fn());
};
const queue = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(run);
  }
};

let listening = false;
/** Calls `fn` on every animation frame in which the page scrolled or resized. */
export function onFrame(fn: Updater) {
  updaters.add(fn);
  if (!listening) {
    listening = true;
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
  }
  queue();
}

/**
 * Progress of a tall section whose content is sticky: 0 when its top reaches the top of the
 * viewport, 1 when its bottom reaches the bottom of the viewport. Values outside 0..1 mean the
 * section is entering or leaving.
 */
export function stickyProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const travel = rect.height - innerHeight;
  return travel > 0 ? -rect.top / travel : 0;
}

/**
 * Hover effects that also play with the keyboard, and on touch screens play once when the
 * element comes into view (design note V19). The element gets `.is-active` while it plays.
 */
export function playOnHover(el: HTMLElement, play: () => void, stop: () => void) {
  el.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && play());
  el.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && stop());
  el.addEventListener('focusin', play);
  el.addEventListener('focusout', (e) => {
    if (!el.contains(e.relatedTarget as Node)) stop();
  });
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
  }
}
