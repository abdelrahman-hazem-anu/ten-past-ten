// What came in last: eight watches, in photographs large enough to look around in.
import { money } from '../../core/format.js';
import { Link } from '../../core/router.jsx';
import { preload } from '../../core/store.jsx';
import { number, upper } from '../time.js';
import Photo from './Photo.jsx';

const TALL = { ratio: 2 / 3, widths: [720, 1400], sizes: '(max-width: 760px) 100vw, 40vw' }, WIDE = { ratio: 3 / 2, widths: [900, 1800], sizes: '(max-width: 760px) 100vw, 56vw' };
const PLACES = ['daydate', 'speedtimer', 'pelagos', 'malachite', 'sarb', 'roadster', 'curren', 'casiorose'], LARGE = {
  daydate: [TALL, 'A yellow gold watch on a grey cushion, with a champagne dial and a fluted ring, in light from the left'],
  speedtimer: [WIDE, 'A steel chronograph with a white dial and black counters, standing on black glass that mirrors it'],
  sarb: [WIDE, 'A steel watch with a black dial on a tan leather strap, lying among brown leather'],
  casiorose: [TALL, 'A dark steel chronograph with a rose ring and a blue centre, seen from below in near darkness'],
};
function Shot({ product: p }) {
  const [kind, alt] = LARGE[p.slug] || [], ready = () => preload('/products/' + p.slug);
  return (
    <Link className="shot" to={'/watches/' + p.slug} onPointerEnter={ready} onFocus={ready}>
      <span className="frame">{kind ? <Photo name={'new-' + p.slug} {...kind} alt={alt} /> : p.image && <img src={p.image} alt={p.imageAlt} width="800" height="1000" loading="lazy" />}</span>
      <span className="shot-name">{p.name}</span><span className="shot-price num">{p.stock > 0 ? money(p.price) : 'Sold out'}</span><span className="shot-maker">{p.maker}</span>
    </Link>
  );
}
export default function Fresh({ items }) {
  // When one of the eight has left the shop, the newest of the others takes its place.
  const rest = items.filter(p => !PLACES.includes(p.slug)).sort((a, b) => b.isNew - a.isNew || b.id - a.id), all = PLACES.map(s => items.find(p => p.slug === s) || rest.shift()), fresh = items.filter(p => p.isNew).length, shot = i => all[i] && <Shot product={all[i]} />;
  return (
    <section className="fresh" aria-labelledby="fresh-title"><div className="wrap">
      <div className="fresh-half">
        <div className="fresh-side"><div className="fresh-head"><h2 id="fresh-title">Just unpacked</h2><p className="lead">{fresh > 8 ? `${upper(number(fresh))} watches came in this month. These eight asked for the large photographs.` : 'These eight asked for the large photographs.'}</p></div>{shot(0)}</div>
        <div className="fresh-side">{shot(1)}<div className="fresh-pair">{shot(2)}{shot(3)}</div></div>
      </div>
      <div className="fresh-half is-turned">
        <div className="fresh-side">{shot(4)}<div className="fresh-pair">{shot(5)}{shot(6)}</div></div>
        <div className="fresh-side">{shot(7)}<p className="fresh-more"><Link className="btn" to="/watches?sort=new">See everything new</Link></p></div>
      </div>
    </div></section>
  );
}
