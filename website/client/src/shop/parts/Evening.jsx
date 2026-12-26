// The first screen: one photograph that stands still, and the name of the shop in metal beside it.
import { money } from '../../core/format.js';
import { srcOf } from '../../core/pictures.js';
import { Link } from '../../core/router.jsx';
import { files } from './Photo.jsx';

/** The watch in the photograph. */
const THIS = 'mnmlst';
export default function Evening({ items }) {
  const p = items?.find(x => x.slug === THIS), n = items?.length || 48;
  return (
    <section className="evening" data-under-bar="name" aria-labelledby="name">
      <picture className="evening-pic">
        <source media="(max-width: 760px), (max-aspect-ratio: 1/1)" srcSet={files('evening-tall', [1200, 1800])} sizes="150vw" width="1800" height="2215" />
        <img src={srcOf('/front/evening-1920.webp')} srcSet={files('evening', [1280, 1920, 2880])} sizes="118vw" width="2880" height="1920" alt="A gold watch with a hammered bezel and a black dial, lying in folds of dark cloth. Its hands stand at ten past ten." fetchpriority="high" />
      </picture>
      <div className="evening-text">
        <h1 id="name" className="gold">Ten <br />Past <br />Ten</h1>
        <p>The time on every watch in every advert. We have {n} of them, for the other 1,438 minutes of the day.</p>
        <Link className="btn btn-main" to="/watches">See the watches</Link>
      </div>
      {p && <Link className="evening-this" to={'/watches/' + p.slug}><span>In the picture</span><b>{p.name}</b><span>{p.maker}, <span className="num">{money(p.price)}</span></span></Link>}
    </section>
  );
}
