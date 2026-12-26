// Sales, added up day after day: a gold line that climbs, and the period before as a pale one behind it. Under it every day stands on its own.
import { useId, useState } from 'react';
import { scale, useBox } from '../admin/charts.jsx';
import { short } from '../core/format.js';
import { clamp } from '../core/motion.js';

/** points: [{ key, label, value, sum, sumBefore }] */
export default function Climb({ label, points, tip, unit = 'day' }) {
  const [box, w] = useBox(), [picked, setAt] = useState(-1), id = useId(), slim = w < 620, H = slim ? 330 : 390, left = slim ? 38 : 48, right = w - (slim ? 12 : 74), foot = slim ? 52 : 64, low = H - 28, top = 20, base = low - foot - 34;
  // A finger that rested on day 60 means nothing once only 7 days are shown.
  const last = points.length - 1, at = picked > last ? -1 : picked, step = (right - left) / points.length, x = i => left + step * (i + .5), { top: max, ticks } = scale(Math.max(points[last].sum, points[last].sumBefore), slim ? 3 : 4), y = v => base - (base - top) * v / max;
  const best = points.reduce((b, p, i) => p.value > points[b].value ? i : b, 0), most = Math.max(1, points[best].value), high = v => foot * v / most, wide = clamp(step * .56, 2, 24), widest = Math.max(...points.map(p => p.label.length)) * 7.4 + 14, every = Math.max(1, Math.ceil(widest / step));
  const line = k => points.map((p, i) => `${x(i).toFixed(1)} ${y(p[k]).toFixed(1)}`).join('L'), now = `M${left} ${base}L${line('sum')}`, then = `M${left} ${base}L${line('sumBefore')}`;
  const pick = e => setAt(clamp(Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left - left) / step), 0, last));
  const key = e => { const to = { ArrowRight: Math.min(last, at + 1), ArrowLeft: at < 0 ? last : Math.max(0, at - 1), Home: 0, End: last, Escape: -1 }[e.key]; if (to !== undefined) { e.preventDefault(); setAt(to); } };
  const baton = (p, i) => { const h = high(p.value), k = Math.min(wide / 3, 4, h), X = x(i) - wide / 2, t = low - h; return h < .5 ? null : <path key={p.key} data-at={i === at ? '' : undefined} d={`M${X} ${low}V${t + k}L${X + k} ${t}H${X + wide - k}L${X + wide} ${t + k}V${low}Z`} />; };
  // What the small columns are stands on the side where the tallest one leaves room for it.
  const side = x(best) - 24 > left + 134 ? 'start' : x(best) + 24 < right - 134 ? 'end' : '';
  const [endNow, endThen] = [y(points[last].sum), y(points[last].sumBefore)], apart = Math.abs(endNow - endThen) < 18 ? 9 : 0, dir = endNow <= endThen ? 1 : -1;
  return (
    <div className="a-plot climb" ref={box} style={{ height: H }}>
      {w > 60 && <svg width={w} height={H} role="img" aria-label={label + '. Use the arrow keys to read each value.'} tabIndex={0} onKeyDown={key} onBlur={() => setAt(-1)} onPointerMove={pick} onPointerDown={pick} onPointerLeave={e => { if (e.pointerType === 'mouse') setAt(-1); }}>
        <defs>
          <linearGradient id={id + 'a'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6a765" stopOpacity=".3" /><stop offset=".45" stopColor="#d99a5c" stopOpacity=".1" /><stop offset="1" stopColor="#c98f5e" stopOpacity="0" /></linearGradient>
          <linearGradient id={id + 'l'} gradientUnits="userSpaceOnUse" x1={left} y1="0" x2={right} y2="0"><stop offset="0" stopColor="#a06a42" /><stop offset=".45" stopColor="#dfae7e" /><stop offset=".8" stopColor="#ffe9cf" /><stop offset="1" stopColor="#efc79d" /></linearGradient>
        </defs>
        <g className="a-grid">{ticks.map(t => <g key={t}><line x1={left} x2={right} y1={y(t)} y2={y(t)} data-zero={t ? undefined : ''} /><text x={left - 10} y={y(t) + 4} textAnchor="end">{short(t)}</text></g>)}</g>
        <path className="climb-area" d={`${now}V${base}Z`} fill={`url(#${id}a)`} /><path className="climb-then" d={then} /><path className="climb-glow" d={now} /><path className="climb-now" d={now} stroke={`url(#${id}l)`} />
        {at >= 0 && <line className="climb-hair" x1={x(at)} x2={x(at)} y1={top - 6} y2={low} />}
        {at >= 0 ? <><circle className="climb-dot-then" cx={x(at)} cy={y(points[at].sumBefore)} r="4" /><circle className="climb-dot" cx={x(at)} cy={y(points[at].sum)} r="6" /></> : <><circle className="climb-dot-then" cx={x(last)} cy={endThen} r="4" /><circle className="climb-dot" cx={x(last)} cy={endNow} r="6" /></>}
        {!slim && <g className="climb-ends"><text x={right + 8} y={endThen + 4 + apart * dir}>{short(points[last].sumBefore)}</text><text className="climb-end" x={right + 8} y={endNow + 5 - apart * dir}>{short(points[last].sum)}</text></g>}
        <text className="climb-name" x={side === 'end' ? right : left} y={low - foot - 9} textAnchor={side || 'start'}>Each {unit} on its own</text>
        <line className="climb-floor" x1={left} x2={right} y1={low} y2={low} /><g className="climb-days">{points.map(baton)}</g>
        {side && points[best].value > 0 && at < 0 && <text className="climb-best" x={clamp(x(best), left + 16, right - 16)} y={low - foot - 9} textAnchor="middle">{short(points[best].value)}</text>}
        <g className="a-axis">{points.map((p, i) => i % every === 0 && x(i) + widest / 2 - 6 <= w + 6 && <text key={p.key} x={x(i)} y={H - 7} textAnchor="middle" data-on={i === at ? '' : undefined}>{p.label}</text>)}</g>
      </svg>}
      {at >= 0 && points[at] && <div className="a-tip" role="status" style={{ left: clamp(x(at), 116, Math.max(116, w - 116)) }}>{tip(points[at])}</div>}
    </div>
  );
}
