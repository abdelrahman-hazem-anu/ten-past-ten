// A watch as a line drawing in millimetres, seen from the front. Its hands stand at its own hour.
import { outline } from '../fx/shape.js';
import { toMin } from '../time.js';

const f = n => n.toFixed(2), TAU = Math.PI * 2;
const ring = (r, n = 120) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, d = r(a); return `${i ? 'L' : 'M'}${f(Math.sin(a) * d)} ${f(-Math.cos(a) * d)}`; }).join('') + 'Z';
const shape = m => m.edge ? outline(m.edge) : () => m.wide / 2;

/** Use inside an svg. `strap` is how much of the strap shows above and below the case. */
export function Watch2D({ model: m, strap = 9 }) {
  const W = m.wide / 2, H = m.high / 2, top = m.lugs ? H - 3 : Math.min(H, shape(m)(0)) - 1, b = m.band / 2, w = m.lugW || 3, time = m.at ? toMin(m.at) : 610, hour = time / 2 % 360, minute = time % 60 * 6, pane = m.pane && outline(m.pane), dial = pane ? Math.min(pane(0), pane(TAU / 4)) : m.dial || 0, at = a => pane ? pane(a) : dial, arm = (deg, l) => { const a = deg * TAU / 360; return `M0 0L${f(Math.sin(a) * l)} ${f(-Math.cos(a) * l)}`; }, y = Math.sqrt(Math.max(0, W * W - (b + w / 2) ** 2)) * .8;
  return (
    <g className="w2d">
      {[1, -1].map(s => <path key={s} className="w2d-strap" d={`M${f(-b)} ${f(s * top)}V${f(s * (H + strap))}H${f(b)}V${f(s * top)}`} />)}
      {m.lugs && <path className="w2d-lugs" strokeWidth={w} d={[1, -1].map(sx => [1, -1].map(sy => `M${f(sx * (b + w / 2))} ${f(sy * y)}V${f(sy * (H - w / 2))}`).join('')).join('')} />}
      {m.crown && <rect className="w2d-crown" x={f(W - .6)} y={f(-m.crown.d / 2)} width={f(m.crown.l + .6)} height={m.crown.d} />}
      <path className="w2d-case" d={ring(shape(m))} />
      {pane ? <path className="w2d-dial" d={ring(pane)} /> : <circle className="w2d-dial" r={dial} />}
      {m.digital ? <text className="w2d-text" y="3.400">{m.at}</text> : <><path className="w2d-ticks" d={Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU, s = Math.sin(a), c = -Math.cos(a); const d = at(a); return `M${f(s * d * .8)} ${f(c * d * .8)}L${f(s * d * .94)} ${f(c * d * .94)}`; }).join('')} /><path className="w2d-hour" d={arm(hour, dial * .52)} /><path className="w2d-minute" d={arm(minute, dial * .8)} /></>}
    </g>
  );
}
