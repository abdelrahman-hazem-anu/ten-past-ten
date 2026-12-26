import { Price, SaveButton } from '../../common/bits.jsx';
import { plain } from '../../core/pictures.js';
import { Link } from '../../core/router.jsx';
import { preload } from '../../core/store.jsx';
import { clock, minuteOf, momentOf } from '../time.js';

/** One watch: its photograph, its time and its name. `big` stands on four places of the grid. */
export default function Card({ product: p, index = 0, eager, big }) {
  const ready = () => preload('/products/' + p.slug), file = big && /^\/watches\//.test(plain(p.image) || '') ? p.image.replace('.webp', '-large.webp') : p.image;
  return (
    <article className="card" data-big={big ? '' : undefined} style={{ '--i': index }}>
      <Link to={'/watches/' + p.slug} className="card-link" onPointerEnter={ready} onFocus={ready}>
        <span className="card-pic frame">{file && <img src={file} alt={p.imageAlt} width="800" height="1000" loading={eager ? 'eager' : 'lazy'} />}</span>
        <span className="card-when"><span className="num">{clock(minuteOf(p))}</span> {momentOf(p)}</span>
        <span className="card-name">{p.name}</span><span className="card-maker">{p.maker}</span>
        {p.stock > 0 ? <Price price={p.price} was={p.was} /> : <span className="price">Sold out</span>}
      </Link>
      <SaveButton product={p} />
    </article>
  );
}
