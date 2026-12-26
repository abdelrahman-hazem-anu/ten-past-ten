import { Link } from '../../core/router.jsx';

/** Everyone who made one of our watches, as one long line of names. */
export default function Makers({ items }) {
  const all = [...items.reduce((m, p) => m.set(p.maker, (m.get(p.maker) || 0) + 1), new Map())].filter(([name]) => name && name !== 'Unsigned').sort((a, b) => a[0].localeCompare(b[0]));
  return <section className="makers" aria-labelledby="makers-title"><div className="wrap"><h2 id="makers-title">{all.length} makers, and none of them is us</h2><ul>{all.map(([name, n]) => <li key={name}><Link to={'/watches?maker=' + encodeURIComponent(name)}>{name}{n > 1 && <sup className="num"><span className="sr">, </span>{n}<span className="sr"> watches</span></sup>}</Link></li>)}</ul></div></section>;
}
