import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon, icons, Trouble } from '../../common/bits.jsx';
import { qs } from '../../core/api.js';
import { Sheet } from '../../core/dialog.jsx';
import { plural } from '../../core/format.js';
import { calm, useMedia } from '../../core/motion.js';
import { Link, useRoute, useTitle } from '../../core/router.jsx';
import { useLoad, useStore } from '../../core/store.jsx';
import { countWith, families, find, readFilters, RUNS, used, WIDTHS } from '../find.js';
import { useWrist } from '../fit.js';
import Card from '../parts/Card.jsx';
import Photo, { files } from '../parts/Photo.jsx';
import WristSlider from '../parts/WristSlider.jsx';
import { clock, minuteOf, SHIFTS, shiftOf } from '../time.js';

const WHO = [['', 'For everyone'], ['women', 'For women'], ['men', 'For men']], SORTS = [['', 'By the hour'], ['new', 'Newest'], ['price-asc', 'Price, low to high'], ['price-desc', 'Price, high to low'], ['size-asc', 'Smallest first'], ['name', 'Maker, A to Z']];
/** The one large photograph in each part of the day. */
const LARGE = ['daydate', 'edifice', 'speedmaster', 'nereide', 'datejust', 'favre'];
const flip = (list, v) => list.includes(v) ? list.filter(x => x !== v) : [...list, v], many = n => plural(n, 'watch', 'watches');

function Search({ f, set }) {
  const [q, setQ] = useState(f.q);
  useEffect(() => { setQ(f.q); }, [f.q]);
  useEffect(() => { if (q === f.q) return; const t = setTimeout(() => set({ q }), 220); return () => clearTimeout(t); }, [q, f]); // eslint-disable-line
  return <label className="look-for"><span className="sr">Search</span><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search, or a time" autoComplete="off" /></label>;
}
function Filters({ items, f, set, wrist, setWrist }) {
  const colours = useMemo(() => families(items), [items]), makers = useMemo(() => [...new Set(items.map(p => p.maker))].filter(Boolean).sort((a, b) => a.localeCompare(b)), [items]);
  const pills = (legend, name, options) => <fieldset className="pick-group"><legend>{legend}</legend><div className="pills">{options.map(([id, text]) => { const n = countWith(items, f, wrist, name, id), on = f[name].includes(id); return <button key={id} type="button" className="pill" aria-pressed={on} disabled={!n && !on} aria-label={`${text}, ${many(n)}`} onClick={() => set({ [name]: flip(f[name], id) })}>{text}</button>; })}</div></fieldset>;
  return (
    <div className="filters">
      {pills('Runs on', 'runs', Object.entries(RUNS))}{pills('Across the case', 'width', Object.entries(WIDTHS).map(([id, [text]]) => [id, text]))}
      <fieldset className="pick-group"><legend>Dial</legend><div className="dots">{colours.map(c => { const n = countWith(items, f, wrist, 'colour', c.name), on = f.colour.includes(c.name); return <button key={c.name} type="button" aria-pressed={on} disabled={!n && !on} title={c.name} aria-label={`${c.name}, ${many(n)}`} onClick={() => set({ colour: flip(f.colour, c.name) })}><i style={{ background: c.hex }} /></button>; })}</div></fieldset>
      <div className="filter-row"><label className="pick"><span className="sr">Maker</span><select value={f.maker} onChange={e => set({ maker: e.target.value })}><option value="">All makers</option>{makers.map(m => <option key={m}>{m}</option>)}</select></label>
        <label className="pick"><span className="sr">For</span><select value={f.who} onChange={e => set({ who: e.target.value })}>{WHO.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
        <label className="tick"><input type="checkbox" checked={f.sale} onChange={() => set({ sale: !f.sale })} /><span>Lower prices</span></label></div>
      <div className="filter-wrist"><WristSlider wrist={wrist} setWrist={v => { setWrist(v); if (!f.fits) set({ fits: true }); }} id="list-wrist" /><label className="tick"><input type="checkbox" checked={f.fits && !!wrist} disabled={!wrist} onChange={() => set({ fits: !f.fits })} /><span>Only what fits it</span></label></div>
    </div>
  );
}
/** The day as a ruler that stays in view. Its hand walks along while you walk down the page. */
function Ruler({ shown }) {
  const hand = useRef(null), [here, setHere] = useState('middle');
  useEffect(() => {
    let raf; const move = () => { raf = 0; const line = innerHeight * .42; let at = 0; for (const s of SHIFTS) { const r = document.getElementById(s.id)?.getBoundingClientRect(); if (!r) continue; if (r.top <= line) at = s.from + 4 * Math.min(1, (line - r.top) / r.height); } if (hand.current) hand.current.style.left = Math.min(99.700, at / 24 * 100) + '%'; setHere(SHIFTS[Math.min(5, Math.floor(at / 4))].id); }, go = () => { raf ||= requestAnimationFrame(move); };
    move(); addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); return () => { cancelAnimationFrame(raf); removeEventListener('scroll', go); removeEventListener('resize', go); };
  }, [shown]);
  return <nav className="ruler" aria-label="Hours"><div className="wrap ruler-in"><i ref={hand} aria-hidden="true" />{SHIFTS.map(s => <a key={s.id} href={'#' + s.id} aria-current={here === s.id ? 'true' : undefined} data-none={shown.includes(s.id) ? undefined : ''} onClick={e => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); history.replaceState(history.state, '', '#' + s.id); }}><b className="num">{String(s.from).padStart(2, '0')}</b><span>{s.name}</span></a>)}</div></nav>;
}

export default function Watches() {
  const { query, go } = useRoute(), { store } = useStore(), { data, error, reload } = useLoad('/products'), wide = useMedia('(min-width: 1100px)'), [open, setOpen] = useState(false), [wrist, setWrist] = useWrist();
  const f = useMemo(() => readFilters(query), [query]), all = data?.items || [], items = useMemo(() => find([...(data?.items || [])], f, wrist), [data, f, wrist]), cat = store?.categories.find(c => c.slug === f.category), n = used(f);
  const url = next => { const { category, maker, q, who, runs, width, colour, sale, fits, sort } = { ...f, ...next }; return '/watches' + qs({ category, maker, q, who, runs, width, colour, sale, fits, sort }); }, set = next => go(url(next), { replace: true, keep: true }), clear = () => set({ maker: '', q: '', who: '', runs: [], width: [], colour: [], sale: false, fits: false });
  const title = cat ? cat.name : f.maker || (data ? `${items.length === all.length ? all.length : 'All'} watches, by the hour` : 'Watches, by the hour');
  useTitle(`${cat ? cat.name : f.maker || 'All watches'}, Ten Past Ten`, cat ? cat.blurb : 'Every watch in the shop, in the order of the day.');
  // The whole day, block after block, as long as nothing is filtered out. Otherwise one plain list.
  const day = !f.sort && !n && !f.category, shifts = SHIFTS.map(s => ({ ...s, items: items.filter(p => shiftOf(minuteOf(p)) === s) }));
  // Links from the front page point at one part of the day, and that part exists only once the list is here.
  useEffect(() => { if (data && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView(); }, [!!data]); // eslint-disable-line
  const filters = <Filters items={all} f={f} set={set} wrist={wrist} setWrist={setWrist} />;
  return (
    <main id="main" className="watches">
      <header className="list-head" data-under-bar="photo">
        <picture><source media="(max-width: 760px)" srcSet={files('day-tall', [800, 1200])} sizes="100vw" width="1200" height="1200" /><Photo name="day" widths={[1280, 1920, 2550]} ratio={2550 / 1198} alt="A watch on a dark wooden table that leaves a long streak of light behind it" loading="eager" fetchpriority="high" /></picture>
        <div className="list-head-text"><h1>{title}</h1><p className="lead">{cat ? cat.blurb : 'Every watch got the half hour that suits it. We hung them up the way sailors cut the day, in six parts of four hours.'}</p></div>
      </header>
      <div className="wrap list-tools">
        <nav className="pills" aria-label="Kinds of watches">{[{ slug: '', name: 'All' }, ...(store?.categories || [])].map(c => <Link key={c.slug} className="pill" to={url({ category: c.slug })} replace keep aria-current={c.slug === f.category ? 'page' : undefined}>{c.name}</Link>)}</nav>
        <div className="watches-bar">
          <button type="button" className="btn btn-small" aria-expanded={wide ? open : undefined} aria-haspopup={wide ? undefined : 'dialog'} onClick={() => setOpen(!open)}>{wide && open ? 'Close the filters' : 'Filter'}{n > 0 && ` (${n})`}</button>
          <div className="watches-count" data-plain={!n && !cat ? '' : undefined}><p aria-live="polite">{data ? many(items.length) : 'Loading'}</p>{n > 0 && <button type="button" className="btn-plain" onClick={clear}>Clear</button>}</div>
          {wide && <Search f={f} set={set} />}<label className="pick sort"><span className="sr">Sort by</span><select value={f.sort} onChange={e => set({ sort: e.target.value })}>{SORTS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
        </div>
        {wide && open && filters}
      </div>
      {error ? <div className="wrap"><Trouble error={error} retry={reload} /></div> : !data ? <div className="wrap cards" aria-hidden="true">{Array.from({ length: 4 }, (_, i) => <div key={i} className="card card-wait"><span className="card-pic" /></div>)}</div>
        : day ? <><Ruler shown={shifts.filter(s => s.items.length).map(s => s.id)} />{shifts.map((s, k) => <section key={s.id} id={s.id} className="part" data-shift={s.id} aria-labelledby={s.id + '-title'}><div className="wrap part-grid">
          <header className="part-head"><p className="part-time time gold" aria-hidden="true">{clock(s.from * 60)}</p><h2 id={s.id + '-title'}>{s.name}</h2><p>{s.line}</p><p className="quiet num">{s.items.length ? `${many(s.items.length)}, until ${clock(s.from * 60 + 240)}` : 'Nobody is on duty at this hour.'}</p></header>
          {s.items.map((p, i) => <Card key={p.id} product={p} index={i} big={LARGE.includes(p.slug)} eager={k === 0 && i < 4} />)}</div></section>)}</>
          : items.length ? <section className="part part-plain" aria-label="Watches"><div className="wrap cards">{items.map((p, i) => <Card key={p.id} product={p} index={Math.min(i, 9)} eager={i < 4} />)}</div></section>
            : <div className="wrap nothing"><p className="lead">Nothing in the shop is all of that at once. Take one filter off and look again.</p><button type="button" className="btn btn-main" onClick={clear}>Clear the filters</button></div>}
      {!wide && <Sheet open={open} onClose={() => setOpen(false)} label="Filters" className="low-sheet"><div className="low-in"><div className="bag-head"><h2>Filter</h2><button type="button" className="close" onClick={() => setOpen(false)} aria-label="Close the filters"><Icon d={icons.close} /></button></div><Search f={f} set={set} />{filters}<button type="button" className="btn btn-main" onClick={() => setOpen(false)}>Show {many(items.length)}</button></div></Sheet>}
    </main>
  );
}
