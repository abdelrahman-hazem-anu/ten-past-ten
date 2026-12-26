import { useEffect, useState } from 'react';
import { money, plural } from '../../core/format.js';
import { calm, useAwake, useSeen } from '../../core/motion.js';
import { Link } from '../../core/router.jsx';
import { useStore } from '../../core/store.jsx';

const START = Date.now(), two = n => String(n).padStart(2, '0');
/** The last thing on every page is the only running clock in the shop. It also knows how long you have been here. */
function Clock() {
  const [now, set] = useState(() => new Date()), [ref, seen] = useSeen(), awake = useAwake();
  useEffect(() => { if (!seen || !awake) return; let t; const go = () => { set(new Date()); t = setTimeout(go, 1005 - Date.now() % 1000); }; go(); return () => clearTimeout(t); }, [seen, awake]);
  const here = Math.floor((now - START) / 60000), text = two(now.getHours()) + ':' + two(now.getMinutes()) + (calm() ? '' : ':' + two(now.getSeconds()));
  return <><p className="foot-clock time gold" ref={ref} aria-hidden="true">{[...text].map((c, i) => <span key={i} data-c={c === ':' ? '' : undefined}>{c}</span>)}</p><p className="lead">{here < 1 ? 'You have only just arrived. No rush.' : `You have been here for ${plural(here, 'minute')}. No rush.`}</p></>;
}
export default function Foot() {
  const { store, me } = useStore(), s = store?.settings;
  return (
    <footer className="foot"><div className="wrap">
      <Clock />
      <div className="foot-rows">
        <nav aria-label="Watches"><h2>Watches</h2><Link to="/watches">All of them, by the hour</Link>{store?.categories.map(c => <Link key={c.slug} to={'/watches?category=' + c.slug}>{c.name}</Link>)}</nav>
        <nav aria-label="Help"><h2>Help</h2><Link to="/wrist">Will it fit my wrist?</Link><Link to="/track">Track an order</Link><Link to={me ? (me.role === 'customer' ? '/account' : '/admin') : '/sign-in'}>{me ? (me.role === 'customer' ? 'Your account' : 'Admin') : 'Sign in'}</Link><Link to="/about">About, and who took the photos</Link></nav>
        <div><h2>Delivery</h2><p>{s ? `To every city in Egypt for ${money(s.deliveryFee)}${s.freeDeliveryFrom ? `, free from ${money(s.freeDeliveryFrom)}` : ''}.` : '\u00a0'}</p><p className="quiet">A student project about databases. Nothing here is really sold, and no maker named here has anything to do with it.</p></div>
      </div>
    </div></footer>
  );
}
