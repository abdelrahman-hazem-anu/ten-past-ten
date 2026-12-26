// The gold watch on the bench. The hours are cut into its ring, noon on top; the marks on the dial are real orders, longer where more of them came in.
import { useEffect, useRef, useState } from 'react';
import { Chart, DAYS, scale } from '../admin/charts.jsx';
import { num, plural } from '../core/format.js';
import { calm, onFrame, smooth } from '../core/motion.js';
import { srcOf } from '../core/pictures.js';
import { files } from '../shop/parts/Photo.jsx';
import { clock, useNow } from '../shop/time.js';

const HOURS = Array.from({ length: 24 }, (_, h) => h), RAD = Math.PI / 180, hh = h => clock(h * 60), WEEK = [-1, 6, 0, 1, 2, 3, 4, 5], dayName = d => d < 0 ? 'All' : DAYS[d].slice(0, 3);
/* All measures are millimetres on the watch: where a mark starts, how long the longest one is, half its width. */
const RIM = 14.75, LONG = 6.2, HALF = .64;

/** Numbers that glide to their new place instead of jumping. */
function useGlide(to) {
  const [shown, set] = useState(() => to.map(() => 0)), last = useRef(shown), key = to.join();
  useEffect(() => {
    if (calm()) { set(to); last.current = to; return; }
    const from = last.current; let t = 0; const stop = onFrame((_, dt) => { t += dt; const k = smooth(0, .7, t), v = to.map((n, i) => (from[i] || 0) + (n - (from[i] || 0)) * k); last.current = v; set(v); if (k >= 1) stop(); }); return stop;
  }, [key]);
  return shown;
}
/** The lamp stands at the upper left. A side of a mark that looks at it is bright, the other one is dark. */
const GOLD = [[126, 80, 46], [205, 146, 96], [255, 229, 196]];
const lit = b => { const [a, z] = b < 0 ? [GOLD[1], GOLD[0]] : [GOLD[1], GOLD[2]], k = Math.abs(b); return `rgb(${a.map((n, i) => Math.round(n + (z[i] - n) * k)).join(' ')})`; };

function Marks({ share, at }) {
  const shape = len => { const tip = len - RIM, k = Math.min(.42, len / 2); return [`M${-HALF}${-RIM}H0V${tip}L${-HALF} ${tip - k}Z`, `M0${-RIM}H${HALF}V${tip - k}L0 ${tip}Z`]; };
  return HOURS.map(h => {
    const a = (h + .5) * 15 + 180, len = LONG * share[h], x = Math.cos(a * RAD) * .6 + Math.sin(a * RAD) * .8, [l, r] = shape(len), dx = .3 * Math.cos(a * RAD) + .34 * Math.sin(a * RAD), dy = .34 * Math.cos(a * RAD) - .3 * Math.sin(a * RAD);
    return <g key={h} transform={`rotate(${a})`} data-at={h === at ? '' : undefined}>{len < .05 ? <circle className="face-none" cy={-RIM + .3} r=".17" /> : <><path className="face-shade" d={l + r} transform={`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`} /><path d={l} fill={lit(x)} /><path d={r} fill={lit(-x)} /></>}</g>;
  });
}

export default function Face({ hours }) {
  const [day, setDay] = useState(-1), [at, setAt] = useState(-1), now = useNow(), values = HOURS.map(h => day < 0 ? hours.reduce((n, d) => n + d[h], 0) : hours[day][h]), most = Math.max(...values), top = Math.max(1, most);
  const share = useGlide(values.map(n => n / top)), rings = scale(most, 3, true).ticks.filter(t => t && t <= most), best = most ? values.indexOf(most) : -1, show = at >= 0 ? at : best;
  const near = e => { const b = e.currentTarget.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2; setAt(Math.hypot(x, y) > b.width / 2 ? -1 : Math.floor(((Math.atan2(x, -y) / RAD - 180 + 720) % 360) / 15)); };
  const key = e => { const to = { ArrowRight: (at + 1) % 24, ArrowLeft: (Math.max(at, 0) + 23) % 24, Home: 0, End: 23, Escape: -1 }[e.key]; if (to !== undefined) { e.preventDefault(); setAt(to); } };
  return (
    <Chart className="face" title="When people order" table={{ columns: ['Hour', day < 0 ? 'Orders' : `Orders on ${DAYS[day]}s`], rows: values.map((n, h) => [hh(h), num(n)]) }}>
      <div className="face-watch">
        <img src={srcOf('/front/face-1500.webp')} srcSet={files('face', [800, 1500])} sizes="(max-width: 1000px) 500px, 740px" width="1500" height="1714" alt="" />
        <div className="face-dial">
          <svg viewBox="-16 -16 32 32" role="img" tabIndex={0} aria-label={`Orders by hour${day < 0 ? '' : ' on ' + DAYS[day] + 's'}. ${best < 0 ? 'None in this period.' : `Most come at ${hh(best)}: ${values[best]}.`} Use the arrow keys to read each hour.`} onPointerMove={near} onPointerDown={near} onPointerLeave={e => { if (e.pointerType === 'mouse') setAt(-1); }} onKeyDown={key} onBlur={() => setAt(-1)}>
            {rings.map(t => <circle key={t} className="face-ring" r={RIM - LONG * t / top} />)}
            <g className="face-marks" data-soft={at >= 0 ? '' : undefined}><Marks share={share} at={at} /></g>
            {rings.map(t => { const r = RIM - LONG * t / top; return <text key={t} className="face-tick" x={-Math.sin(45 * RAD) * r} y={Math.cos(45 * RAD) * r + .34}>{num(t)}</text>; })}
            <path className="face-now" d="M-.07-8.700H.07L.1-14.550H.66L0-15.950-.66-14.550H-.1Z" transform={`rotate(${now / 4 + 180})`} />
          </svg>
          <p className="face-says" role="status">{show < 0 ? <span>No orders<br />in this period</span> : <><b>{hh(show)}</b><span>{plural(values[show], 'order')}</span><small>{at >= 0 ? `until ${hh(show + 1)}` : 'the busiest hour'}</small></>}</p>
        </div>
      </div>
      <div className="face-days" role="group" aria-label="Day of the week">{WEEK.map(d => <button key={d} type="button" aria-pressed={d === day} aria-label={d < 0 ? 'Every day' : DAYS[d]} onClick={() => { setDay(d); setAt(-1); }}>{dayName(d)}</button>)}</div>
    </Chart>
  );
}
