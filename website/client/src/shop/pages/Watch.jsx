import { useEffect, useMemo, useRef, useState } from 'react';
import { Price, SaveButton, Trouble } from '../../common/bits.jsx';
import ExtraPicker, { askForWords, chosen, missing } from '../../common/Extras.jsx';
import { money } from '../../core/format.js';
import { calm, useSeen } from '../../core/motion.js';
import { Link, useRoute, useTitle } from '../../core/router.jsx';
import { useLoad, useStore } from '../../core/store.jsx';
import { fitOf, STRAPS, strapOf, TYPICAL, useWords, useWrist } from '../fit.js';
import Card from '../parts/Card.jsx';
import { CaseBack } from '../parts/Engrave.jsx';
import Gallery from '../parts/Gallery.jsx';
import OnWrist from '../parts/OnWrist.jsx';
import WristSlider from '../parts/WristSlider.jsx';
import { byHour, clock, minuteOf, momentOf } from '../time.js';
import NotFound from './NotFound.jsx';

const Neighbour = ({ p, text }) => <Link className="next-door" to={'/watches/' + p.slug}><span className="frame"><img src={p.image} alt="" width="800" height="1000" loading="lazy" /></span><span className="next-text"><span className="quiet">{text}</span><span className="time gold">{clock(minuteOf(p))}</span><b>{p.name}</b><span className="quiet">{p.maker}</span></span></Link>;
export default function Watch({ slug }) {
  const { bag, store, me } = useStore(), { go } = useRoute(), { data, error, reload } = useLoad('/products/' + slug), list = useLoad('/products');
  // The list already knows the name, price and picture, so the page has something to show before the details arrive.
  const p = data?.product || list.data?.items.find(x => x.slug === slug), full = !!data;
  const [wrist, setWrist] = useWrist(), [size, setSize] = useState(''), [extras, setExtras] = useState({}), [ask, setAsk] = useState(''), [noWords, setNoWords] = useState(''), [shot, setShot] = useState(0), [back, setBack] = useState(false), [kept, keep] = useWords(), sizes = useRef(null), [buy, buySeen] = useSeen({ margin: '-60px 0px 0px 0px' });
  useTitle(p && `${p.name} by ${p.maker}, Ten Past Ten`, p?.short);
  const colour = p?.colours[0], variants = useMemo(() => (data?.product.variants || []).filter(v => v.colour === colour?.name), [data, colour?.name]), variant = variants.find(v => v.size === size && v.stock > 0), straps = !!p?.sizes.some(s => STRAPS[s.size]);
  useEffect(() => { setExtras({}); setAsk(''); setNoWords(''); setShot(0); setBack(false); setSize(''); }, [slug]);
  // Someone who told us their wrist does not have to choose the strap again.
  useEffect(() => { if (full && straps && wrist && !size) { const s = strapOf(wrist); if (variants.some(v => v.size === s && v.stock > 0)) setSize(s); } }, [full, wrist, straps]); // eslint-disable-line
  const picked = chosen(p?.extras || [], extras), cut = picked.find(e => p.extras.find(x => x.id === e.id).needs === 'text'), words = cut ? (cut.note || '').trim() : '';
  if (error?.status === 404) return <NotFound what="That watch is not in the shop." />;
  if (error && !p) return <main id="main" className="page"><Trouble error={error} retry={reload} /></main>;
  if (!p) return <main id="main" className="watch" aria-busy="true"><div className="watch-top wrap"><div className="gallery"><div className="gallery-main"><div className="gallery-window" /></div></div></div></main>;

  const total = p.price + picked.reduce((n, e) => n + e.price, 0), model = p.model?.dial || p.model?.digital ? p.model : null, fit = fitOf(p.model, wrist), last = model ? (full ? p.images.length : 1) : -1;
  const pickSize = s => { setSize(s); setAsk(''); }, slide = v => { setWrist(v); const s = strapOf(v); if (straps && variants.some(x => x.size === s && x.stock > 0)) pickSize(s); else if (straps) { setSize(''); setAsk(`A ${s.toLowerCase()} strap would be yours, but it is sold out.`); } };
  // Engraving: the words you tried on the front page come along, and the model turns round to show them.
  const pickExtras = v => { let next = v; for (const [g, x] of Object.entries(v)) if (x && !extras[g] && x.note === '' && kept) next = { ...next, [g]: { ...x, note: kept } }; setExtras(next); setAsk(''); setNoWords(''); const e = chosen(p.extras, next).find(e => p.extras.find(x => x.id === e.id).needs === 'text'); if (e && model) { if (e.note !== kept) keep(e.note || ''); setShot(last); setBack(true); } else if (back && !e) setBack(false); };
  const add = () => {
    if (!variant) { setAsk(straps ? 'Pick a strap length first. The slider knows which one is yours.' : 'Pick a size first.'); sizes.current?.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); sizes.current?.querySelector('button:not([disabled])')?.focus({ preventScroll: true }); return; }
    const text = missing(p.extras, extras); setNoWords(text); if (text) { askForWords(); return; }
    bag.add({ variantId: variant.id, qty: 1, extras: picked, slug: p.slug, name: p.name, image: p.image, colour: colour.name, size: variant.size, price: p.price, was: p.was }); setAsk(''); bag.setOpen(true);
  };
  const team = me && me.role !== 'customer', sold = full && !variants.some(v => v.stock > 0), label = sold ? 'Sold out' : `Add to bag${variant ? ', ' + money(total) : ''}`;
  const all = byHour(list.data?.items || []), at = all.findIndex(x => x.slug === slug), before = all[(at - 1 + all.length) % all.length], after = all[(at + 1) % all.length], related = (data?.related || []).filter(r => r.slug !== before?.slug && r.slug !== after?.slug);
  return (
    <main id="main" className="watch">
      <div className="watch-top wrap">
        <Gallery key={slug} product={p} model={model} full={full} shot={shot} setShot={i => { setShot(i); if (i !== last) setBack(false); }} back={back} setBack={setBack} words={words} wrist={wrist || TYPICAL} />
        <div className="watch-buy">
          <div className="watch-title"><p className="watch-when"><span className="time gold">{clock(minuteOf(p))}</span>{momentOf(p)}</p><h1>{p.name}</h1><p><Link className="link" to={'/watches?maker=' + encodeURIComponent(p.maker)}>{p.maker}</Link></p><Price price={p.price} was={p.was} /><p className="lead">{p.short}</p></div>
          <fieldset className="pick-group" ref={sizes}><legend>{straps ? 'Strap' : 'Size'}</legend>
            <div className="pills even">{(full ? variants : p.sizes).map(v => <button key={v.size} type="button" className="pill" aria-pressed={v.size === size && v.stock > 0} disabled={full && !v.stock} aria-label={`${v.size}${STRAPS[v.size] ? ', for a wrist ' + STRAPS[v.size] : ''}${full && !v.stock ? ', sold out' : ''}`} onClick={() => pickSize(v.size)}><span>{v.size}{STRAPS[v.size] && <small>{STRAPS[v.size]}</small>}</span></button>)}</div>
            {straps && <WristSlider wrist={wrist} setWrist={slide} id="buy-wrist" />}
            <p className="watch-note" role="status">{ask ? <span className="field-error">{ask}</span> : variant && variant.stock <= 3 ? `Only ${variant.stock} left with this strap.` : fit ? <><b>{fit.title}.</b> {fit.text}</> : straps ? 'Lay a strip of paper round your wrist and measure it. That is all it takes.' : '\u00a0'}</p>
          </fieldset>
          {full && <ExtraPicker wrong={noWords} extras={p.extras} value={extras} onChange={pickExtras} title="" />}
          {cut && <div className="watch-back"><CaseBack words={words} empty="Your words" /></div>}
          <div className="watch-go" ref={buy}>{team ? <p className="quiet">You are signed in as part of the team, so the bag is switched off.</p> : <button type="button" className="btn btn-main" disabled={!full || sold} onClick={add}>{label}</button>}<SaveButton product={p} withText /></div>
          {store && <p className="quiet">{store.settings.freeDeliveryFrom && p.price >= store.settings.freeDeliveryFrom ? 'Delivery is free for this one.' : `Delivery is ${money(store.settings.deliveryFee)} to any city in Egypt.`}</p>}
        </div>
      </div>
      {full && <section className="watch-facts pale"><div className="wrap"><p className="watch-story">{p.description}</p>{p.specs.length > 0 && <dl className="specs">{p.specs.map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>}</div></section>}
      {full && model?.high && <section className="watch-fit" aria-labelledby="fit-title"><div className="wrap watch-fit-in"><h2 id="fit-title">{fit ? fit.title : 'Will it fit?'}</h2><div className="watch-fit-text"><p className="lead">{fit ? `${fit.text} It is ${Math.round(model.high)} millimetres from end to end, and your wrist is about ${Math.round(wrist * 3.25)} wide from above.` : `It is ${Math.round(model.high)} millimetres from end to end. Slide in your wrist and see where it ends.`}</p>{!straps && <WristSlider wrist={wrist} setWrist={setWrist} id="fit-wrist" />}<Link className="link" to={'/wrist?watch=' + slug}>Try the other watches on this wrist</Link></div></div><OnWrist product={p} wrist={wrist} /></section>}
      {at >= 0 && all.length > 2 && <nav className="doors" aria-label="Earlier and later"><div className="wrap doors-in"><Neighbour p={before} text="Before it" /><Neighbour p={after} text="After it" /></div></nav>}
      {related.length > 1 && <section className="wrap watch-related"><div className="head-row"><h2>Same job, other hours</h2><Link className="link" to={'/watches?category=' + p.category}>All of {p.categoryName}</Link></div><div className="cards">{related.slice(0, 4).map((r, i) => <Card key={r.id} product={r} index={i} />)}</div></section>}
      {!team && full && !sold && <div className="buy-bar" data-on={buySeen ? undefined : ''} inert={buySeen ? '' : undefined}><span><b>{p.name}</b><span className="num">{variant && straps ? variant.size + ', ' : ''}{money(total)}</span></span><button type="button" className="btn btn-main btn-small" onClick={add}>{variant ? 'Add to bag' : 'Pick a strap'}</button></div>}
    </main>
  );
}
