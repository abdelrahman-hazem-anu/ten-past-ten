// One lamp for all the gold in the shop. The light stands where your pointer is; on a phone it wanders a little as the page goes by. Only letters and lines answer to it, never a photograph.
import { calm, clamp, ease, onFrame } from '../../core/motion.js';

let at = .42, want = .42, stop = null, all = [], seen = 0;
const paint = t => { if (t - seen > .6) { all = [...document.querySelectorAll('.gold')].filter(el => { const r = el.getBoundingClientRect(); return r.bottom > -80 && r.top < innerHeight + 80; }); seen = t; } const v = at.toFixed(3); for (const el of all) el.style.setProperty('--lamp', v); };
const go = () => { stop ||= onFrame((t, dt) => { at = ease(at, want, 4.5, dt); paint(t); if (Math.abs(at - want) < .0015) { stop(); stop = null; } }); };
/** Lights the lamp. Answers a function that puts it out. */
export function lamp() {
  if (calm()) return () => {};
  const move = e => { if (e.pointerType !== 'mouse') return; want = clamp(.08 + e.clientX / innerWidth * .84); go(); }, roll = () => { if (matchMedia('(hover: hover)').matches) return; want = .5 - .4 * Math.cos(scrollY / 520 + .2); go(); };
  addEventListener('pointermove', move, { passive: true }); addEventListener('scroll', roll, { passive: true });
  return () => { removeEventListener('pointermove', move); removeEventListener('scroll', roll); stop?.(); stop = null; };
}
