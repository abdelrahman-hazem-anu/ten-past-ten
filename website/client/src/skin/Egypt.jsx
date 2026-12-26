// Egypt at night. Every city that ordered is a light, larger where more orders go. Most of the lights stand close together in the north, so a watchmaker's loupe lies on them.
import { useId, useState } from 'react';
import { Chart, useBox } from '../admin/charts.jsx';
import { Empty } from '../admin/ui.jsx';
import { money, num, plural } from '../core/format.js';
import { CANAL, LAKE, LAND, NILE, PLACES } from './egypt.js';

const K = Math.cos(27 * Math.PI / 180), WEST = 24.45, NORTH = 32, MID = [31.22, 30.6], WIDE = 1.46;
const SIDES = { r: [1, 0, 'start'], l: [-1, 0, 'end'], t: [0, -1, 'middle'], b: [0, 1, 'middle'], tr: [.75, -.8, 'start'], tl: [-.75, -.8, 'end'], bl: [-.75, .9, 'end'], br: [.75, .9, 'start'] };

/** Names go on one after the other, the largest city first. One that would lie on another name or light, or stick out, tries its other sides; if none is free it stays away (the list and the table still have it). */
function place(lights, to, fits) {
  const taken = lights.map(l => { const [x, y] = to(l.p), k = l.r * .7; return [x - k, y - k, x + k, y + k]; });
  return lights.flatMap(l => {
    const [x, y] = to(l.p), long = `${l.city} ${l.orders}`.length * 6.8 + 2, far = l.r + 6;
    for (const side of [l.p[2], ...Object.keys(SIDES)]) {
      const [sx, sy, anchor] = SIDES[side], X = x + sx * far, Y = y + sy * (far + 5) + 4.5, left = anchor === 'start' ? X : anchor === 'end' ? X - long : X - long / 2, box = [left, Y - 11, left + long, Y + 3];
      if (fits(box) && !taken.some(t => box[0] < t[2] + 2 && box[2] > t[0] - 2 && box[1] < t[3] && box[3] > t[1])) { taken.push(box); return [{ ...l, X, Y, anchor }]; }
    }
    return [];
  });
}
/** The land, the water and the lights at one scale. to = [degrees] -> [pixels] */
function Land({ to, id, lights, at, named }) {
  const path = pts => pts.map((p, i) => (i ? 'L' : 'M') + to(p).map(n => n.toFixed(1)).join(' ')).join(''), land = path(LAND) + 'Z';
  return <>
    <path className="egypt-shore" d={land} /><path className="egypt-land" d={land} fill={`url(#${id}g)`} />
    <path className="egypt-lake" d={path(LAKE)} /><path className="egypt-canal" d={path(CANAL)} />{NILE.map((n, i) => <path key={i} className="egypt-nile" d={path(n)} />)}
    {Object.entries(PLACES).map(([city, p]) => { const [x, y] = to(p); return <circle key={city} className="egypt-dot" cx={x} cy={y} r="1.5" />; })}
    {lights.map(l => { const [x, y] = to(l.p); return <circle key={l.city} className="egypt-halo" cx={x} cy={y} r={l.r * 2.5 + 5} fill={`url(#${id}h)`} />; })}
    {lights.map(l => { const [x, y] = to(l.p); return <g key={l.city} data-at={l.city === at ? '' : undefined} className="egypt-light"><circle className="egypt-disc" cx={x} cy={y} r={l.r} /><circle className="egypt-core" cx={x} cy={y} r={Math.min(2.4, l.r)} /></g>; })}
    {named.map(l => <text key={l.city} className="egypt-name" data-at={l.city === at ? '' : undefined} x={l.X} y={l.Y} textAnchor={l.anchor}>{l.city} <tspan>{num(l.orders)}</tspan></text>)}
  </>;
}

export default function Egypt({ cities }) {
  const [box, w] = useBox(), [at, setAt] = useState(null), id = useId(), slim = w < 640, known = cities.filter(c => PLACES[c.city]), most = Math.max(1, ...known.map(c => c.orders)), all = cities.reduce((n, c) => n + c.orders, 0);
  const R = slim ? Math.max(0, w / 2 - 6) : Math.min(190, w * .228), per = slim ? (w - 4) / (12.55 * K) : Math.min(50, (w - R * 2 - 10) / (10.65 * K)), mapH = 10.35 * per, H = slim ? mapH + R * 2 + 26 : Math.max(mapH, R * 2 + 20), [cx, cy] = slim ? [w / 2, mapH + R + 14] : [w - R - 6, per * 5.1], zoom = R / WIDE;
  const far = p => [(p[0] - WEST) * K * per + 2, (NORTH - p[1]) * per], close = p => [cx + (p[0] - MID[0]) * K * zoom, cy - (p[1] - MID[1]) * zoom], inLoupe = p => Math.hypot((p[0] - MID[0]) * K, p[1] - MID[1]) < WIDE * .97;
  const lights = size => known.map(c => ({ ...c, p: PLACES[c.city], r: Math.max(2.4, Math.sqrt(c.orders / most) * size) })).sort((a, b) => b.r - a.r), small = lights(slim ? 13 : 17), big = lights(slim ? 21 : 25).filter(l => inLoupe(l.p));
  const names = place(small.filter(l => !inLoupe(l.p)), far, b => b[0] > 0 && b[2] < w && (slim || Math.hypot(Math.max(b[0], Math.min(cx, b[2])) - cx, Math.max(b[1], Math.min(cy, b[3])) - cy) > R + 4)), closeNames = place(big, close, b => [0, 2].every(i => [1, 3].every(j => Math.hypot(b[i] - cx, b[j] - cy) < R - 10)));
  const [mx, my] = far(MID), mr = WIDE * per, angle = Math.atan2(cy - my, cx - mx), rays = [1, -1].map(s => { const a = angle + s * Math.acos(Math.max(-1, Math.min(1, (mr - R) / Math.hypot(cx - mx, cy - my)))); return `M${mx + Math.cos(a) * mr} ${my + Math.sin(a) * mr}L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R}`; }).join('');
  const point = e => { const b = e.currentTarget.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, glass = Math.hypot(x - cx, y - cy) < R; let hit = null, near = 30; for (const l of glass ? big : small) { const [a, c] = (glass ? close : far)(l.p), d = Math.hypot(a - x, c - y) - l.r; if (d < near) { near = d; hit = l.city; } } setAt(hit); };
  const said = cities.find(c => c.city === at);
  return (
    <Chart className="dash-card dash-wide egypt" title="Where they go" note={cities.length ? `${plural(all, 'order')} to ${plural(cities.length, 'city', 'cities')}. The larger the light, the more orders.` : ''} table={{ columns: ['City', 'Orders', 'Sales'], rows: [...cities].sort((a, b) => b.orders - a.orders).map(c => [c.city, num(c.orders), money(c.revenue)]) }}>
      {!cities.length ? <Empty>The first order of this period lights the first city.</Empty> : <div className="egypt-both">
        <div className="egypt-map" ref={box} style={{ height: H }}>
          {w > 60 && <svg width={w} height={H} role="img" aria-label={`Map of Egypt. ${known.slice(0, 5).map(c => `${c.city}: ${plural(c.orders, 'order')}`).join(', ')}.`} onPointerMove={point} onPointerDown={point} onPointerLeave={() => setAt(null)}>
            <defs>
              <radialGradient id={id + 'h'}><stop offset="0" stopColor="#ffe0b4" stopOpacity=".95" /><stop offset=".3" stopColor="#f0a95f" stopOpacity=".42" /><stop offset="1" stopColor="#c8783a" stopOpacity="0" /></radialGradient>
              <linearGradient id={id + 'g'} x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stopColor="#0e2b38" /><stop offset="1" stopColor="#051822" /></linearGradient>
              <linearGradient id={id + 'm'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9cf" /><stop offset=".22" stopColor="#c08552" /><stop offset=".45" stopColor="#efc79d" /><stop offset=".7" stopColor="#7d4f2d" /><stop offset="1" stopColor="#dfae7e" /></linearGradient>
              <clipPath id={id + 'c'}><circle cx={cx} cy={cy} r={R - 5} /></clipPath>
            </defs>
            <Land to={far} id={id} lights={small} at={at} named={names} />
            {!slim && <path className="egypt-rays" d={rays} />}<circle className="egypt-spot" cx={mx} cy={my} r={mr} />
            <circle className="egypt-drop" cx={cx + 5} cy={cy + 9} r={R} /><circle className="egypt-glass" cx={cx} cy={cy} r={R - 2} />
            <g clipPath={`url(#${id}c)`} className="egypt-close"><Land to={close} id={id} lights={big} at={at} named={closeNames} /></g>
            <circle className="egypt-rim" cx={cx} cy={cy} r={R - 3.5} stroke={`url(#${id}m)`} /><circle className="egypt-rim-in" cx={cx} cy={cy} r={R - 8} />
          </svg>}
        </div>
        <div className="egypt-side"><ol className="egypt-list">{[...cities].sort((a, b) => b.orders - a.orders).slice(0, 9).map(c => <li key={c.city} data-at={c.city === at ? '' : undefined} onPointerEnter={() => setAt(c.city)} onPointerLeave={() => setAt(null)}><b>{c.city}</b><span className="num">{num(c.orders)}</span><i style={{ '--v': c.orders / most }} aria-hidden="true" /></li>)}</ol>
          <p className="a-sr" role="status">{said ? `${said.city}: ${plural(said.orders, 'order')}` : ''}</p></div>
      </div>}
    </Chart>
  );
}
