// The five kinds, side by side like the frames of a film.
import { Link } from '../../core/router.jsx';
import Photo from './Photo.jsx';

const KINDS = [['dress', 'Dress', 'Dinner, and staying for coffee.'], ['chrono', 'Chrono', 'Eggs, laps, parking.'], ['dive', 'Dive', 'The sea, or the kitchen sink.'], ['everyday', 'Everyday', 'All of it.'], ['digital', 'Digital', 'One look, and you know.']];
export default function Kinds({ items }) {
  return (
    <section className="kinds" aria-labelledby="kinds-title">
      <div className="wrap"><h2 id="kinds-title">What will you do in it?</h2></div>
      <ul>{KINDS.map(([slug, name, line]) => { const n = items.filter(p => p.category === slug).length; return n > 0 && (
        <li key={slug}><Link to={'/watches?category=' + slug}><Photo name={'kind-' + slug} widths={[420, 900]} ratio={3 / 5} sizes="(max-width: 760px) 100vw, 20vw" />
          <span className="kinds-text"><b>{name}<sup className="num"><span className="sr">, </span>{n}<span className="sr"> watches. </span></sup></b><span>{line}</span></span></Link></li>); })}</ul>
    </section>
  );
}
