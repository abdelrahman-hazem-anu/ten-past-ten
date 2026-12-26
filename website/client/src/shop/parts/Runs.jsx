// The inside of a watch, as large as the screen, and how many of ours never need a battery.
import { Link } from '../../core/router.jsx';
import { number, upper } from '../time.js';
import Photo, { files } from './Photo.jsx';

export default function Runs({ items }) {
  const n = items.filter(p => p.model?.runs === 'itself').length; if (!n) return null;
  return (
    <section className="runs" aria-labelledby="runs-title">
      <picture><source media="(max-width: 760px)" srcSet={files('gears-tall', [720, 1300])} sizes="100vw" width="1300" height="1625" /><Photo name="gears" widths={[1280, 1920, 2550]} ratio={3 / 2} sizes="90vw" alt="The open inside of a gold watch, very close: bridges, wheels and one red stone behind a pale minute track" /></picture>
      <div className="runs-text"><h2 id="runs-title">{upper(number(n))} of them run on you</h2><p className="lead">There is no battery inside. A small weight swings along with your arm and winds a spring, so the watch goes for as long as you do.</p><Link className="btn" to="/watches?runs=itself">Watches that wind themselves</Link></div>
    </section>
  );
}
