// The day of the shop: every half hour belongs to one watch. It opens at the time it is where you are, and you can slide through the rest of the day.
import { useMemo, useState } from 'react';
import { Price } from '../../common/bits.jsx';
import { Link } from '../../core/router.jsx';
import { byHour, clock, minuteOf, momentOf, useNow, watchAt, words } from '../time.js';
import Sweep from './Sweep.jsx';

const large = file => innerWidth * devicePixelRatio > 1700 && file ? file.replace('.webp', '-large.webp') : file;
export default function Now({ items }) {
  const now = useNow(), [picked, pick] = useState(null), all = useMemo(() => byHour(items), [items]), p = picked || watchAt(items, now), at = all.indexOf(p), min = picked ? minuteOf(p) : now, last = all.length - 1;
  // The numbers under the slider stand where the watches of these hours are.
  const hours = [0, 3, 6, 9, 12, 15, 18, 21].map(h => [h, all.findIndex(q => minuteOf(q) >= h * 60)]).filter(([, i]) => i >= 0);
  return (
    <section className="now pale" id="now" aria-labelledby="now-title"><div className="wrap now-in">
      <Link className="now-pic" to={'/watches/' + p.slug} tabIndex="-1" aria-hidden="true"><span className="frame"><Sweep src={large(p.image)} alt="" loading="lazy" /></span></Link>
      <div className="now-text">
        <p className="now-time time gold" aria-hidden="true">{clock(min)}</p>
        <h2 id="now-title">{picked ? 'At' : 'It is'} {words(min)}{picked ? ' it is' : '. That makes it'} {momentOf(p).toLowerCase()}.</h2>
        <div className="now-what" aria-live="polite"><h3>{p.name}</h3><p className="quiet">{p.maker}</p><Price price={p.price} was={p.was} /></div>
        <div className="row"><Link className="btn btn-main" to={'/watches/' + p.slug}>See this watch</Link>{picked && <button type="button" className="btn-plain" onClick={() => pick(null)}>Back to now</button>}</div>
      </div>
      <div className="now-day">
        <label htmlFor="day">Slide through the day. Every half hour belongs to another watch.</label>
        <input id="day" type="range" min="0" max={last} step="1" value={at} style={{ '--n': last }} aria-valuetext={`${clock(minuteOf(p))}, ${momentOf(p)}, ${p.name} by ${p.maker}`} onChange={e => pick(all[+e.target.value])} />
        <p className="now-hours num" aria-hidden="true">{hours.map(([h, i]) => <span key={h} style={{ '--at': i / last }}>{String(h).padStart(2, '0')}</span>)}</p>
      </div>
    </div></section>
  );
}
