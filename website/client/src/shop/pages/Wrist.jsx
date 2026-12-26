import { useMemo } from 'react';
import { Price, Trouble } from '../../common/bits.jsx';
import { Link, useRoute, useTitle } from '../../core/router.jsx';
import { useLoad } from '../../core/store.jsx';
import { fitOf, TYPICAL, useWrist } from '../fit.js';
import OnWrist from '../parts/OnWrist.jsx';
import { Watch2D } from '../parts/Outline.jsx';
import WristSlider from '../parts/WristSlider.jsx';
import { nowMin, watchAt } from '../time.js';

/** Every watch laid over the same arm, one at a time, on a wrist as thick as yours. */
export default function Wrist() {
  const { query, go } = useRoute(), { data, error, reload } = useLoad('/products'), [wrist, setWrist] = useWrist(), size = wrist || TYPICAL;
  useTitle('Will it fit your wrist? Ten Past Ten', 'Slide in your wrist and lay every watch in the shop on it, drawn to scale or in true size.');
  const all = useMemo(() => (data?.items || []).filter(p => p.model?.high && (p.model.dial || p.model.digital)).sort((a, b) => a.model.high - b.model.high || a.model.wide - b.model.wide), [data]);
  const p = all.find(x => x.slug === query.get('watch')) || (all.length ? watchAt(all, nowMin()) : null), fit = p && fitOf(p.model, size), good = all.filter(x => fitOf(x.model, size).id !== 'over').length;
  return (
    <main id="main" className="wristpage">
      <header className="wrap wrist-head"><div><h1>Will it fit your wrist?</h1><p className="lead">Lay a strip of paper round it, mark where the ends meet, and measure the strip.</p></div><WristSlider wrist={wrist} setWrist={setWrist} id="page-wrist" /></header>
      {error ? <div className="wrap"><Trouble error={error} retry={reload} /></div> : !p ? <div className="wrist-stage" aria-hidden="true" /> : <>
        <section className="wrist-stage" aria-label={`${p.name} on a wrist of ${size} centimetres`}>
          <OnWrist product={p} wrist={wrist} />
          <div className="wrap wrist-now"><div aria-live="polite"><h2>{fit.title}</h2><p>{fit.text}{!wrist && ` That is on a wrist of ${TYPICAL} centimetres. Slide in yours.`}</p></div><div className="wrist-this"><h3>{p.name}</h3><p className="quiet">{p.maker}</p><Price price={p.price} was={p.was} /><Link className="btn btn-main btn-small" to={'/watches/' + p.slug}>See this watch</Link></div></div>
        </section>
        <section className="wrist-shelf pale" aria-labelledby="shelf-title"><div className="wrap">
          <div className="head-row"><h2 id="shelf-title">Lay on another one</h2><Link className="link" to={wrist ? '/watches?fits=1' : '/watches'}>{wrist ? `See the ${good} that fit you` : 'See them all'}</Link></div>
          <ul>{all.map(x => { const m = x.model, w = m.wide + 12, f = fitOf(m, size); return <li key={x.id} data-fit={f.id}><button type="button" aria-pressed={x === p} aria-label={`${x.name} by ${x.maker}: ${f.title.toLowerCase()}`} onClick={() => go('/wrist?watch=' + x.slug, { replace: true, keep: true })}><svg viewBox={`${-w / 2} -37 ${w} 74`} aria-hidden="true"><Watch2D model={m} strap={9} /></svg><b>{x.name}</b><span>{x.maker}</span></button></li>; })}</ul>
        </div></section>
      </>}
    </main>
  );
}
