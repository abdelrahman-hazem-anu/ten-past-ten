import { useEffect, useRef, useState } from 'react';
import { Sheet } from '../../core/dialog.jsx';
import { Link, useRoute } from '../../core/router.jsx';
import { useStore } from '../../core/store.jsx';
import { useNow, words } from '../time.js';
import Logo from './Logo.jsx';

const LINKS = [['/watches', 'Watches'], ['/wrist', 'Your wrist'], ['/#engrave', 'Engraving'], ['/about', 'About']];
export default function Bar() {
  const { bag, me, store } = useStore(), { path } = useRoute(), now = useNow(), news = store ? store.settings.announcement : '\u00a0';
  const [away, setAway] = useState(false), [over, setOver] = useState({ '/': 'name', '/watches': 'photo' }[path] || ''), [menu, setMenu] = useState(false), [wound, setWound] = useState(0), before = useRef(bag.count);
  // Down the page the bar steps aside, back up it returns. On top of a photograph it has no ground of its own, and on the front page no small name either: the large one is there.
  useEffect(() => {
    let last = scrollY; const f = () => { const y = scrollY, first = document.querySelector('[data-under-bar]'), on = !!first && first.getBoundingClientRect().bottom > Math.min(innerHeight * .4, 260); setOver(on ? first.dataset.underBar : ''); if (Math.abs(y - last) >= 8) setAway(y > last && y > 160); if (Math.abs(y - last) >= 8) last = y; };
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); return () => { removeEventListener('scroll', f); removeEventListener('resize', f); };
  }, [path]);
  useEffect(() => { setAway(false); setMenu(false); }, [path]);
  // Something new in the bag winds the crown.
  useEffect(() => { const more = bag.count > before.current; before.current = bag.count; if (more) { setWound(n => n + 1); setAway(false); } }, [bag.count]);
  const account = me ? [me.role === 'customer' ? '/account' : '/admin', me.role === 'customer' ? 'Account' : 'Admin'] : ['/sign-in', 'Sign in'], here = to => path === to || (to === '/watches' && path.startsWith('/watches/')) ? 'page' : undefined;
  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <header className="bar" data-away={away ? '' : undefined} data-over={over || undefined}>
        {news && <p className="notice">{news}</p>}
        <div className="bar-in">
          <nav className="bar-links" aria-label="Main">{LINKS.map(([to, text]) => <Link key={to} to={to} aria-current={here(to)}>{text}</Link>)}</nav>
          <Link to="/" className="bar-logo" aria-label="Ten Past Ten, front page"><Logo /></Link>
          <div className="bar-tools">
            <span className="bar-time">{words(now)}</span>
            <Link to={account[0]} className="on-wide">{account[1]}</Link>
            <button type="button" className="menu-btn" onClick={() => setMenu(true)} aria-haspopup="dialog">Menu</button>
            <button type="button" className="crown" data-full={bag.count ? '' : undefined} style={{ '--wound': wound }} onClick={() => bag.setOpen(true)} aria-label={`Bag, ${bag.count} ${bag.count === 1 ? 'watch' : 'watches'}`}><span>Bag</span><b className="num">{bag.count}</b><i aria-hidden="true" /></button>
          </div>
        </div>
      </header>
      <div className="sweeper" aria-hidden="true" />
      <Sheet open={menu} onClose={() => setMenu(false)} label="Menu" className="menu">
        <div className="menu-in">
          <div className="menu-top"><p>It is {words(now)}.</p><button type="button" className="btn btn-small" onClick={() => setMenu(false)}>Close</button></div>
          <nav aria-label="Menu">{[['/', 'Front page'], ...LINKS, ['/track', 'Track an order'], account].map(([to, text]) => <Link key={to} to={to} aria-current={here(to)} onClick={() => setMenu(false)}>{text}</Link>)}</nav>
        </div>
      </Sheet>
    </>
  );
}
