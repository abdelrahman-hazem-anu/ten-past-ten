// The workshop's overview: a gold watch on the bench whose dial shows the shop's own day, one line that climbs with the sales, photographs of what sells, and Egypt at night.
import { useEffect } from 'react';
import { Bars, Change, Chart, RangeTabs, useDash } from '../admin/charts.jsx';
import { Act, Empty, Page, Status, useAdmin, useList } from '../admin/ui.jsx';
import { Trouble } from '../common/bits.jsx';
import { post } from '../core/api.js';
import { ago, date, dateShort, money, num, plural } from '../core/format.js';
import { clamp } from '../core/motion.js';
import { srcOf } from '../core/pictures.js';
import { Link } from '../core/router.jsx';
import { useStore } from '../core/store.jsx';
import { lamp } from '../shop/fx/lamp.js';
import Climb from './Climb.jsx';
import Egypt from './Egypt.jsx';
import Face from './Face.jsx';
import './dash.css';

const hello = () => { const h = new Date().getHours(); return h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
const share = n => (n * 100).toFixed(n * 100 < 10 ? 1 : 0) + '%', Pic = ({ src, size = 64 }) => src ? <img className="pic" src={src} alt="" width={size} height={size} loading="lazy" /> : <span className="pic" aria-hidden="true" />;

/** What waits for a hand, with the watches themselves. */
function Todo({ d }) {
  const some = [['new', 'to pack'], ['packed', 'for the driver'], ['shipped', 'on the road']].map(([s, text]) => ({ to: '/admin/orders?status=' + s, n: d.status[s], text: `${d.status[s] === 1 ? 'order' : 'orders'} ${text}`, pics: d.waiting[s], loud: s === 'new' })), low = [...new Set(d.low.map(v => v.image).filter(Boolean))].slice(0, 4);
  return <ul className="todo">{[...some, { to: '/admin/stock?view=low', n: d.lowCount, text: 'running low', pics: low }].map(t => <li key={t.to}><Link to={t.to} data-some={t.n ? '' : undefined} data-loud={t.loud && t.n ? '' : undefined}><b className="num">{num(t.n)}</b><span className="todo-pics" aria-hidden="true">{t.pics.map(src => <img key={src} src={srcOf(src)} alt="" width="48" height="48" />)}</span><span className="todo-text">{t.text}</span></Link></li>)}</ul>;
}

/** The first one gets the large photograph. The line under each is as long as its share of what the first one earned. */
const Sellers = ({ products }) => <ol className="sellers">{products.slice(0, 7).map(p => <li key={p.id}><Link to={'/admin/products/' + p.id}><span className="sellers-pic">{p.image && <img src={p.image} alt="" width="800" height="1000" loading="lazy" />}</span><i style={{ '--v': p.revenue / Math.max(1, products[0].revenue) }} aria-hidden="true" /><b>{p.name}</b><span className="num">{money(p.revenue)}</span><small>{num(p.units)} sold, {p.stock ? `${num(p.stock)} left` : 'none left'}</small></Link></li>)}</ol>;

const DAYSMAX = 60, LOW = 14;
/** How long the stock lasts at the speed of the last 30 days, on a track of 60 days. */
function Reserve({ changed }) {
  const { data, error, reload } = useList('/admin/stock'), { say } = useStore(), all = (data?.items || []).filter(v => v.sold30 > 0).map(v => ({ ...v, days: v.stock / v.sold30 * 30 })).sort((a, z) => a.days - z.days || z.sold30 - a.sold30), low = all.filter(v => v.days < LOW).length, rows = all.slice(0, 7), says = v => !v.stock ? 'Sold out' : v.days < 1 ? 'Today' : v.days > DAYSMAX ? '60+ days' : plural(Math.floor(v.days), 'day');
  const wind = async v => { await post('/admin/stock/' + v.variantId, { delta: 10, reason: 'restock' }); say(`10 more ${v.name}, ${v.size.toLowerCase()}.`); changed(); reload(); };
  return (
    <Chart className="dash-card reserve" title="Power reserve" note="How many days the stock lasts if it keeps selling like this." table={{ columns: ['Watch', 'In stock', 'Sold in 30 days', 'Lasts'], rows: all.map(v => [`${v.name}, ${v.size.toLowerCase()}`, num(v.stock), num(v.sold30), says(v)]) }}>
      {error ? <Trouble error={error} retry={reload} /> : data && !rows.length ? <Empty>Nothing was sold in the last 30 days, so nothing runs down.</Empty> : <>
        <ul className="reserve-rows">{rows.map(v => <li key={v.variantId} data-low={v.days < LOW ? '' : undefined}><Pic src={v.image} /><Link className="reserve-name" to={'/admin/stock?q=' + encodeURIComponent(v.name)}><b>{v.name}</b><small>{v.size}, {num(v.stock)} left</small></Link><b className="reserve-days">{says(v)}</b><Act className="a-btn a-btn-small" run={() => wind(v)} aria-label={`Add 10 to ${v.name}, ${v.size}`}>+10</Act><span className="reserve-track" aria-hidden="true"><i style={{ '--v': clamp(v.days / DAYSMAX) }} /></span></li>)}</ul>
        <p className="reserve-says">{data && (low ? `${plural(low, 'strap length')} will run out within two weeks. ` : 'Everything that sells lasts longer than two weeks. ')}<Link className="a-link" to="/admin/stock?view=low">Open the stock</Link></p></>}
    </Chart>
  );
}

/** Five photographs as the bars of a chart: as tall as what each kind sold. */
const PHOTOS = ['dress', 'chrono', 'dive', 'everyday', 'digital'];
const Kinds = ({ rows }) => { const most = Math.max(1, ...rows.map(r => r.revenue)); return <ol className="by-kind-bars">{rows.map(r => <li key={r.slug}><Link to={'/admin/products?category=' + r.slug}><span className="by-kind-room"><i style={{ '--v': r.revenue / most, backgroundImage: PHOTOS.includes(r.slug) ? `url(${srcOf(`/front/kind-${r.slug}-900.webp`)})` : undefined }} aria-hidden="true" /></span><b>{r.name}</b><span className="num">{money(r.revenue)}</span><small>{plural(r.units, 'watch', 'watches')}</small></Link></li>)}</ol>; };

export default function Dashboard({ me }) {
  const dash = useDash(), { can, changed } = useAdmin(), d = dash.data, head = { title: `${hello()}, ${me.first_name}`, className: 'dash', actions: <RangeTabs value={dash.range} onChange={dash.setRange} /> };
  useEffect(lamp, []);
  if (dash.error && !d) return <Page {...head}><Trouble error={dash.error} retry={dash.reload} /></Page>;
  if (!d) return <Page {...head}><div className="dash-wait" role="status"><span className="a-sr">Loading the numbers</span><i /><i /><i /></div></Page>;
  const { kpis: k, previous: b } = d, weekly = d.range === 365, full = s => weekly ? `Week of ${dateShort(s.day)}` : dateShort(s.day), before = weekly ? 'year before' : `${plural(d.range, 'day')} before`, sold = size => d.sizes.find(s => s.size === size)?.units || 0;
  let sum = 0, sumBefore = 0; const points = d.series.map((s, i) => { const p = d.previousSeries[i]; sum += s.revenue; sumBefore += p?.revenue || 0; return { key: s.day, label: dateShort(s.day), value: s.revenue, orders: s.orders, sum, sumBefore, full: full(s) }; });
  const small = (name, value, now, then, more) => <div><dt>{name}</dt><dd className="num">{value}</dd><Change now={now} before={then} {...more} /></div>, others = d.sizes.filter(s => !['Short', 'Regular', 'Long'].includes(s.size));
  return (
    <Page {...head} lead={<>{date(d.from)} to {date(d.to)}</>}>
      <div className="bench" data-busy={dash.busy ? '' : undefined}>
        <section className="sums" aria-label="Sales and orders">
          <div className="sums-main"><h2>Sales</h2><p style={{ '--c': num(k.revenue).length }}><small>EGP</small><span className="gold">{num(k.revenue)}</span></p><div><Change now={k.revenue} before={b.revenue} /><span className="sums-than"> than the {before}</span></div></div>
          <dl>{small('Orders', num(k.orders), k.orders, b.orders)}{small('Watches sold', num(k.units), k.units, b.units)}{small('Average order', money(k.average), k.average, b.average)}{small('Cancelled', share(k.cancelled), k.cancelled, b.cancelled, { share: true, lessIsGood: true })}</dl>
        </section>
        <Face hours={d.hours} />
      </div>
      <Todo d={d} />
      <Chart className="climbing" title={weekly ? 'Sales, week by week' : 'Sales, day by day'} note="Added up from left to right." extra={<ul className="dash-key"><li><i data-now="" />{weekly ? 'This year' : `These ${plural(d.range, 'day')}`}</li><li><i data-then="" />The {before}</li></ul>} table={{ columns: [weekly ? 'Week' : 'Day', 'Sales', 'Orders', 'Added up', `The ${before}`], rows: points.map(p => [p.full, money(p.value), num(p.orders), money(p.sum), money(p.sumBefore)]) }}>
        <Climb unit={weekly ? 'week' : 'day'} label={`Sales from ${date(d.from)} to ${date(d.to)}, added up`} points={points} tip={p => <><b>{p.full}</b><span>{p.value ? `${money(p.value)}, ${plural(p.orders, 'order')}` : 'Nothing sold'}</span><span>{money(p.sum)} so far</span><span>{money(p.sumBefore)} by then, the {before}</span></>} />
      </Chart>
      <Chart className="selling" title="Best sellers" table={{ columns: ['Watch', 'Sold', 'Sales', 'In stock'], rows: d.products.map(p => [p.name, num(p.units), money(p.revenue), num(p.stock)]) }}>{d.products.length ? <Sellers products={d.products} /> : <Empty>The first sale of this period puts a watch here.</Empty>}</Chart>
      <div className="pair">
        <Reserve changed={() => { changed(); dash.reload(); }} />
        <section className="dash-card latest"><header className="dash-head"><div><h2>Latest orders</h2><p>The newest on top, with the watch they chose.</p></div><Link className="a-link" to="/admin/orders">All orders</Link></header>
          <ul>{d.recent.slice(0, 7).map(o => <li key={o.id}><Link to={'/admin/orders/' + o.id}><Pic src={o.image} /><span className="latest-who"><b>{o.name}</b><small>{o.what}{o.units > 1 ? ` and ${o.units - 1} more` : ''}</small></span><b className="num">{money(o.total)}</b><span className="latest-when"><Status value={o.status} /><small>{ago(o.placedAt)}</small></span></Link></li>)}</ul></section>
      </div>
      <Egypt cities={d.cities} />
      <Chart className="by-kind" title="Which kind they choose" note="The larger the photograph, the more this kind sold." table={{ columns: ['Kind', 'Sales', 'Watches'], rows: d.categories.map(c => [c.name, money(c.revenue), num(c.units)]) }}>{d.categories.length ? <Kinds rows={d.categories} /> : <Empty>Nothing was sold in this period.</Empty>}</Chart>
      <div className="pair">
        <Chart className="dash-card" title="How long the straps are" note={d.sizes[0] && d.kpis.units ? `${Math.round(d.sizes[0].units / Math.max(1, d.sizes.reduce((n, s) => n + s.units, 0)) * 100)} of 100 watches leave with the ${d.sizes[0].size.toLowerCase()} one.` : undefined} table={{ columns: ['Strap', 'Watches'], rows: d.sizes.map(s => [s.size, num(s.units)]) }}><Bars rows={[...['Short', 'Regular', 'Long'].map(name => ({ key: name, name, value: sold(name) })), ...others.slice(0, 5).map(s => ({ key: s.size, name: s.size, value: s.units }))]} read={n => plural(n, 'watch', 'watches')} /></Chart>
        <Chart className="dash-card" title="Engraving and extras" note="What they add before they pay." table={{ columns: ['Extra', 'Times', 'Sales'], rows: d.extras.map(e => [e.name, num(e.units), money(e.revenue)]) }}>{d.extras.length ? <Bars rows={[...d.extras].sort((a, b) => b.units - a.units).slice(0, 5).map(e => ({ key: e.group + e.name, name: e.name, value: e.units }))} read={n => plural(n, 'time')} /> : <Empty>Nobody added an extra in this period.</Empty>}</Chart>
      </div>
      {!can('products') && <p className="a-small">You can pack orders and count stock. Prices, products and codes are changed by a manager.</p>}
    </Page>
  );
}
