// The geometry of a rectangular dial: where a hand from the middle meets the edge, and what it has already passed.
const RAD = Math.PI / 180;
/** Where a hand at `deg` (0 is twelve o'clock, clockwise) meets the edge of a rectangle. Measured from its middle. */
export function edge(deg, w, h) { const x = Math.sin(deg * RAD), y = -Math.cos(deg * RAD), k = Math.min(Math.abs(x) > 1e-6 ? w / 2 / Math.abs(x) : 1e9, Math.abs(y) > 1e-6 ? h / 2 / Math.abs(y) : 1e9); return [x * k, y * k]; }

/** A hand as a path around 0,0: it starts at `a` pixels from the middle and ends in a point at `b`. The widths are halves. */
export function hand(deg, a, b, wide, thin, tip = 9) {
  const x = Math.sin(deg * RAD), y = -Math.cos(deg * RAD), at = (d, s) => `${(x * d - y * s).toFixed(2)} ${(y * d + x * s).toFixed(2)}`, near = wide + (thin - wide) * Math.max(0, a) / Math.max(1, b);
  return `M${at(a, -near)}L${at(b, -thin)}L${at(b + tip, 0)}L${at(b, thin)}L${at(a, near)}Z`;
}
/** A block on the frame at `deg`, standing straight on its side: from `a` to `b` pixels outside the window, `half` to both sides. */
export function block(deg, w, h, a, b, half) {
  const [x, y] = edge(deg, w, h), f = n => n.toFixed(1); if (Math.abs(Math.abs(x) - w / 2) < .01) { const s = Math.sign(x); return `M${f(x + s * a)} ${f(y - half)}H${f(x + s * b)}V${f(y + half)}H${f(x + s * a)}Z`; }
  const s = Math.sign(y); return `M${f(x - half)} ${f(y + s * a)}V${f(y + s * b)}H${f(x + half)}V${f(y + s * a)}Z`;
}
export const minuteDeg = min => (min % 60) * 6, hourDeg = min => (min % 720) / 2;
