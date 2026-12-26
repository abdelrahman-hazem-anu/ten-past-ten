// The workshop: the menu stands on the right, where the crown of a watch is. A light runs along its edge to the open page, and every page has its own photograph (see skin.css).
import { useEffect, useRef, useState } from 'react';
import marks from '../admin/marks.js';
import { WORDS } from '../admin/ui.jsx';
import { Icon, icons } from '../common/bits.jsx';
import { Sheet } from '../core/dialog.jsx';
import { num } from '../core/format.js';
import { Link, useRoute } from '../core/router.jsx';
import Logo from '../shop/parts/Logo.jsx';
import { useNow, words } from '../shop/time.js';

const Item = ({ n, current, ...rest }) => (
  <Link to={n.to} aria-current={n.key === current ? 'page' : undefined} {...rest}><Icon d={marks[n.key]} /><span>{n.label}</span>{n.badge > 0 && <b className="work-badge" data-loud={n.key === 'orders' ? '' : undefined}>{num(n.badge)}<span className="a-sr">{n.key === 'orders' ? ' new' : ' low'}</span></b>}</Link>
);
/** What time it is, on a dial and in words. */
function Clock() {
  const now = useNow();
  return <div className="work-clock"><svg viewBox="-50 -50 100 100" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <path key={i} d={i % 3 ? 'M0-46V-40' : 'M0-46V-35'} transform={`rotate(${i * 30})`} />)}<path className="work-hour" d="M0 5V-24" transform={`rotate(${now / 2})`} /><path className="work-minute" d="M0 7V-38" transform={`rotate(${now % 60 * 6})`} /></svg><span>{words(now)}</span></div>;
}
export default function Shell({ me, nav, current, onLogout, children }) {
  const [more, setMore] = useState(false), { path } = useRoute(), list = useRef(null), thumb = nav.filter(n => ['home', 'orders', 'stock'].includes(n.key));
  useEffect(() => { setMore(false); }, [path]);
  useEffect(() => {
    const el = list.current, set = () => { const on = el.querySelector('[aria-current=page]'); el.toggleAttribute('data-mark', !!on); if (on) { el.style.setProperty('--y', on.offsetTop + 'px'); el.style.setProperty('--h', on.offsetHeight + 'px'); } };
    set(); const watch = new ResizeObserver(set); watch.observe(el); return () => watch.disconnect();
  }, [current, nav.length]);
  const person = <Link to="/admin/me" className="work-who" aria-current={current === 'me' ? 'page' : undefined}><b>{me.first_name} {me.last_name}</b><span>{WORDS[me.role]}</span></Link>;
  return (
    <div className="work" data-page={current}>
      <aside className="work-rail">
        <Link to="/admin" className="work-mark" aria-label="Ten Past Ten, workshop"><Logo /><span>Workshop</span></Link>
        <nav ref={list} aria-label="Admin">{nav.map(n => <Item key={n.key} n={n} current={current} />)}</nav>
        <Clock />
        <div className="work-me">{person}<Link to="/" className="work-small">See the shop</Link><button type="button" className="work-small" onClick={onLogout}>Sign out</button></div>
      </aside>
      <header className="work-top"><Link to="/admin" aria-label="Ten Past Ten, workshop"><Logo /></Link><Link to="/admin/me">{me.first_name}</Link></header>
      {children}
      <nav className="work-thumb" aria-label="Admin">{thumb.map(n => <Item key={n.key} n={n} current={current} />)}<button type="button" onClick={() => setMore(true)} aria-haspopup="dialog" data-on={thumb.some(n => n.key === current) ? undefined : ''}><span>More</span><i aria-hidden="true" /></button></nav>
      <Sheet open={more} onClose={() => setMore(false)} label="Every page" className="work-more">
        <div className="work-more-head">{person}<button type="button" className="a-close" onClick={() => setMore(false)} aria-label="Close"><Icon d={icons.close} /></button></div>
        <nav aria-label="Every page">{nav.map(n => <Item key={n.key} n={n} current={current} onClick={() => setMore(false)} />)}</nav>
        <div className="work-more-foot"><Link to="/" className="a-btn">See the shop</Link><button type="button" className="a-btn" onClick={onLogout}>Sign out</button></div>
      </Sheet>
    </div>
  );
}
