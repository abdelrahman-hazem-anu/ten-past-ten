// The cheapest and the dearest watch of the shop, side by side, with one sentence that runs across both.
import { money } from '../../core/format.js';
import { Link } from '../../core/router.jsx';
import Photo from './Photo.jsx';

const LARGE = { dalas: ['low', [800, 1470]], daytona: ['high', [800, 1600]] };
function Half({ product: p, says }) {
  const own = LARGE[p.slug];
  return <Link className="same-half" to={'/watches/' + p.slug}>{own ? <Photo name={own[0]} widths={own[1]} ratio={1} sizes="(max-width: 760px) 100vw, 50vw" /> : p.image && <img src={p.image.replace('.webp', '-large.webp')} alt="" loading="lazy" />}<span className="same-text"><span>{says}</span><b className="num">{money(p.price)}</b><span className="same-name">{p.name}, {p.maker}</span></span></Link>;
}
export default function Same({ items }) {
  const all = items.filter(p => p.stock > 0).sort((a, b) => a.price - b.price); if (all.length < 2) return null;
  return <section className="same" aria-labelledby="same-title"><h2 id="same-title"><span>Both show</span> <span>the same time</span></h2><Half product={all[0]} says="The least you can pay here" /><Half product={all[all.length - 1]} says="The most" /></section>;
}
