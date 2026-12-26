// The workbench: turns measures in millimetres into shapes. x runs to the crown, y to twelve o'clock, z towards you.
import { BufferAttribute, BufferGeometry } from 'three';
export { cut, soft } from './shape.js';

export const TAU = Math.PI * 2;
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], unit = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export class Shell {
  constructor(flat = 1) { this.p = []; this.n = []; this.u = []; this.i = []; this.flat = flat; }      // `flat`: half the width that a picture laid on it from the front should cover
  point(p, n, u) { this.p.push(...p); this.n.push(...n); this.u.push(...(u || [p[0] / this.flat / 2 + .5, p[1] / this.flat / 2 + .5])); return this.p.length / 3 - 1; }
  /** A band between two rows of points. Seen from outside, B lies to the left of A when you walk along the row. */
  band(A, B, NA, NB = NA, UA, UB) { const o = this.p.length / 3; A.forEach((p, j) => { this.point(p, NA[j], UA?.[j]); this.point(B[j], NB[j], UB?.[j]); }); for (let j = 0; j < A.length - 1; j++) { const a = o + j * 2; this.i.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
  /** A flat lid over a row of points. `side` 1 looks towards you, -1 away from you. */
  lid(row, normal, centre) { const c = this.point(centre || row.reduce((s, p) => add(s, p), [0, 0, 0]).map(v => v / row.length), normal), ids = row.map(p => this.point(p, normal)); const ok = dot(cross(sub(row[1], row[0]), sub(centre || row[Math.floor(row.length / 2)], row[0])), normal) > 0; for (let j = 0; j < ids.length - 1; j++) this.i.push(...(ok ? [ids[j], ids[j + 1], c] : [ids[j + 1], ids[j], c])); }
  geometry() { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(this.u), 2)); g.setIndex(this.i); return g; }
}

/** The edge of a case as seen from the front: how far it is from the middle at each angle. Circles, and polygons with soft corners: [[direction in degrees, distance] ...]. */
export const circle = r => () => r;
/** Teeth along an edge, like on a coin. */
export const teeth = (R, n, deep) => a => R(a) - deep * (.5 - .5 * Math.cos(a * n)) ** 2;

/** A rectangle with round corners, as a list of points for every inset. */
export const plate = (w, h, r = .6, n = 4) => inset => { const x = Math.max(.01, w / 2 - inset), y = Math.max(.01, h / 2 - inset), q = Math.max(.01, Math.min(r, x, y)), out = []; [[1, 1, 0], [1, -1, 90], [-1, -1, 180], [-1, 1, 270]].forEach(([sx, sy, from]) => { for (let i = 0; i <= n; i++) { const a = (from + i / n * 90) * TAU / 360; out.push([sx * (x - q) + Math.sin(a) * q, sy * (y - q) + Math.cos(a) * q]); } }); return out; };
/** A triangle that points down, with its middle at 0. */
export const wedge = (w, h) => inset => { const k = 1 - inset / (w * h / (w + Math.hypot(w, 2 * h))), all = [[-w / 2, h / 3], [w / 2, h / 3], [0, -h * 2 / 3]].map(p => p.map(v => v * k)); return all.flatMap(([x, y], i) => { const [a, b] = all[(i + 1) % 3]; return [.02, .3, .7, .98].map(f => [x + (a - x) * f, y + (b - y) * f]); }); };
const polar = (R, seg) => inset => Array.from({ length: seg }, (_, j) => { const a = j / seg * TAU, r = Math.max(0, R(a) - inset); return [Math.sin(a) * r, Math.cos(a) * r]; });

/** Stacks outlines on each other: steps are [how far in from the edge, z, another outline?], from the back to the front. Smooth along the edge, with a crease between two steps unless `round`. */
export function loft(shape, steps, { seg = 160, points = false, round = false, top = false, bottom = false, flat, side, shell = new Shell(flat) } = {}) {
  const line = R => points ? R : polar(R, seg), rows = steps.map(([inset, z, R = shape]) => { const r = line(R)(inset).map(([x, y]) => [x, y, z]); r.push(r[0]); return r; }); seg = rows[0].length - 1;
  const normals = rows.slice(1).map((B, k) => { const A = rows[k]; return A.map((_, j) => { const mid = r => sub(r[(j + 1) % seg], r[(j - 1 + seg) % seg]), up = sub(B[j], A[j]); return unit(cross(up, unit(add(mid(A), mid(B))))); }); });
  const between = (k, j) => k === 0 ? normals[0][j] : k === normals.length ? normals[k - 1][j] : unit(add(normals[k - 1][j], normals[k][j]));
  let run = 0; const round_ = side && rows[0].map((p, j) => run += j ? Math.hypot(p[0] - rows[0][j - 1][0], p[1] - rows[0][j - 1][1]) : 0), on = row => side && row.map((p, j) => [round_[j] / side, Math.hypot(p[0], p[1]) / side * .5 + p[2] / side]);      // `side`: scratches run around the edge, one tile every so many millimetres
  for (let k = 0; k < rows.length - 1; k++) shell.band(rows[k], rows[k + 1], round ? rows[k].map((_, j) => between(k, j)) : normals[k], round ? rows[k].map((_, j) => between(k + 1, j)) : normals[k], on(rows[k]), on(rows[k + 1]));
  if (top) shell.lid(rows.at(-1), [0, 0, 1], [0, 0, steps.at(-1)[1]]); if (bottom) shell.lid(rows[0], [0, 0, -1], [0, 0, steps[0][1]]);
  return shell;
}

/** Pulls a cross-section along a path. Each frame is { o, up }: a place, and the direction that is "out" there; x always stays x. `shapeAt(k)` gives the section as [x, out] points. */
export function sweep(frames, shapeAt, { closed = true, crease = .8, caps = true, shell = new Shell(), long = 1 } = {}) {
  const rows = frames.map((f, k) => { const s = shapeAt(k); const row = s.map(([x, u]) => [f.o[0] + x, f.o[1] + f.up[1] * u, f.o[2] + f.up[2] * u]); if (closed) row.push(row[0]); return row; }), n = rows[0].length - 1, along = k => { const a = rows[Math.max(0, k - 1)], b = rows[Math.min(rows.length - 1, k + 1)]; return j => sub(b[j], a[j]); };
  const face = rows.map((row, k) => { const t = along(k); return Array.from({ length: n }, (_, j) => unit(cross(unit(add(t(j), t(j + 1))), sub(row[j + 1], row[j])))); });
  const corner = (k, j, e) => { const other = closed ? (e === 0 ? (j - 1 + n) % n : (j + 1) % n) : e === 0 ? j - 1 : j + 1, a = face[k][j], b = face[k][other]; return b && dot(a, b) > crease ? unit(add(a, b)) : a; };
  let run = 0; const lengths = frames.map((f, k) => run += k ? Math.hypot(...sub(f.o, frames[k - 1].o)) : 0), across = [0]; for (let j = 0; j < n; j++) across.push(across[j] + Math.hypot(...sub(rows[0][j + 1], rows[0][j])));
  for (let j = 0; j < n; j++) shell.band(rows.map(r => r[j + 1]), rows.map(r => r[j]), rows.map((_, k) => corner(k, j, 1)), rows.map((_, k) => corner(k, j, 0)), lengths.map(v => [across[j + 1] / across[n], v / long]), lengths.map(v => [across[j] / across[n], v / long]));
  if (caps && closed) { const first = rows[0], last = rows.at(-1); shell.lid(first, unit(sub(rows[0][0], rows[1][0]))); shell.lid(last, unit(sub(rows.at(-1)[0], rows.at(-2)[0]))); }
  return shell;
}
/** A section with a flat back and softly rounded shoulders. */
export const slab = (w, t, r = .5, bulge = 0) => { const x = w / 2, k = Math.min(r, t * .48); return [[-x + k, -t / 2], [-x, -t / 2 + k], [-x, t / 2 - k], [-x + k * .3, t / 2 - k * .3], [-x + k, t / 2], [-x * .5, t / 2 + bulge * .75], [0, t / 2 + bulge], [x * .5, t / 2 + bulge * .75], [x - k, t / 2], [x - k * .3, t / 2 - k * .3], [x, t / 2 - k], [x, -t / 2 + k], [x - k, -t / 2]].reverse(); };

/** A section with straight, clean chamfers, for lugs. */
export const bevelled = (w, h, c = .5) => { const x = w / 2, y = h / 2, k = Math.min(c, x * .8, y * .8); return [[-x, y - k], [-x + k, y], [x - k, y], [x, y - k], [x, -y + k * .5], [x - k * .5, -y], [-x + k * .5, -y], [-x, -y + k * .5]].reverse(); };

/** Hands and markers lie flat on the dial. `line` runs from tail to tip as [y, half width]. With a ridge the two halves slope like a roof and catch the light one after the other. */
export function blade(line, { thick = .3, ridge = 0, edge = .06 } = {}) {
  const s = new Shell(), flatten = (a, b, c, n) => { const o = [a, b, c].map(p => s.point(p, n)); s.i.push(...o); }, quad = (a, b, c, d) => { const n = unit(cross(sub(b, a), sub(c, a))); flatten(a, b, c, n); flatten(a, c, d, n); };
  for (let k = 0; k < line.length - 1; k++) {
    const [y0, w0] = line[k], [y1, w1] = line[k + 1], e0 = Math.min(edge, w0 * .4), e1 = Math.min(edge, w1 * .4), top = thick + ridge;
    for (const m of [1, -1]) {
      const P = (x, y, z) => [x * m, y, z], q = (a, b, c, d) => m > 0 ? quad(a, b, c, d) : quad(d, c, b, a);
      if (Math.abs(y1 - y0) < 1e-6) { q(P(w0, y0, 0), P(w1, y1, 0), P(w1, y1, thick), P(w0, y0, thick)); continue; }
      q(P(w0, y0, 0), P(w1, y1, 0), P(w1, y1, thick - e1), P(w0, y0, thick - e0));                                  // the side
      q(P(w0, y0, thick - e0), P(w1, y1, thick - e1), P(w1 - e1, y1, thick), P(w0 - e0, y0, thick));                  // the edge
      q(P(w0 - e0, y0, thick), P(w1 - e1, y1, thick), P(0, y1, top), P(0, y0, top));                                  // the top
    }
  }
  const [ya, wa] = line[0], [yb, wb] = line.at(-1); quad([-wa, ya, 0], [wa, ya, 0], [wa, ya, thick], [-wa, ya, thick]); quad([wb, yb, 0], [-wb, yb, 0], [-wb, yb, thick], [wb, yb, thick]);
  return s;
}

/** Half a strap around a wrist: from the lug at height y to the middle of the back. `open` 1 lays it flat. Returns a function: millimetres along the strap → frame. */
export function wrap({ y, z, long, lean = .9, open = 0, n = 90 }) {
  const ds = long / n, bend = q => Array.from({ length: n + 1 }, (_, k) => lean + (Math.PI - lean) * (k / n) ** q), reach = q => bend(q).reduce((s, a, k, all) => s + (k ? Math.cos((a + all[k - 1]) / 2) * ds : 0), y);
  let lo = .25, hi = 4; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (reach(m) > 0) hi = m; else lo = m; }                // the bend that makes both halves meet at the back
  const flat = Array.from({ length: n + 1 }, (_, k) => .10 + .24 * k / n), angles = bend((lo + hi) / 2).map((a, k) => a + (flat[k] - a) * open), pts = [[0, y, z]];
  for (let k = 1; k <= n; k++) { const a = (angles[k] + angles[k - 1]) / 2, p = pts[k - 1]; pts.push([0, p[1] + Math.cos(a) * ds, p[2] - Math.sin(a) * ds]); }
  return s => { const t = Math.min(n, Math.max(0, s / ds)), k = Math.min(n - 1, Math.floor(t)), f = t - k, a = angles[k] + (angles[k + 1] - angles[k]) * f, o = [0, 1, 2].map(i => pts[k][i] + (pts[k + 1][i] - pts[k][i]) * f + (s > long ? [0, Math.cos(a), -Math.sin(a)][i] * (s - long) : 0)); return { o, up: [0, Math.sin(a), Math.cos(a)], a }; };
}

/** A ring of straight folds, as on a gold watch: `n` ridges that run from radius r0 at height z0 up to r1 at z1, `deep` millimetres between ridge and valley. Every fold is flat, so it flashes on its own. */
export function folds(n, r0, z0, r1, z1, deep) {
  const s = new Shell(), out = unit([z1 - z0, r0 - r1, 0]), N = [out[0], out[1]], at = (i, r, z, d) => { const a = i / (n * 2) * TAU, k = i % 2 ? d : 0; return [Math.sin(a) * (r - N[0] * k), Math.cos(a) * (r - N[0] * k), z - N[1] * k]; };
  for (let i = 0; i < n * 2; i++) { const A = at(i + 1, r0, z0, deep), B = at(i, r0, z0, deep), C = at(i, r1, z1, deep * .72), D = at(i + 1, r1, z1, deep * .72), nn = unit(cross(sub(B, A), sub(D, A))), o = [A, B, C, D].map(p => s.point(p, nn)); s.i.push(o[0], o[1], o[2], o[0], o[2], o[3]); }
  return s;
}
