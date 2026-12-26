import { Link, useTitle } from '../../core/router.jsx';
import { useLoad } from '../../core/store.jsx';
import { HOW_MANY, SCENES, WHO } from '../credits.js';
import Photo from '../parts/Photo.jsx';
import { byHour } from '../time.js';

const Out = ({ to, children }) => <a className="link" href={to} target="_blank" rel="noopener noreferrer">{children}</a>;
export default function About() {
  const { data } = useLoad('/products'), shown = byHour(data?.items || []).filter(p => WHO[p.slug]);
  useTitle('About and credits, Ten Past Ten', 'Who made this shop, who took the photographs, and what is real about the watches.');
  return (
    <main id="main" className="about">
      <header className="wrap about-head">
        <div><h1>For the other 1,438 minutes</h1><p className="lead">Every watch in every advert says ten past ten, because the hands look like a smile. It says so twice a day. This shop is for the rest of it, so each of our watches has a half hour of its own.</p></div>
        <span className="frame"><Photo name="gears-tall" widths={[720, 1300]} ratio={.8} sizes="(max-width: 900px) 100vw, 40vw" alt="The golden wheels inside a watch" loading="eager" /></span>
      </header>
      <div className="wrap about-text">
        <section><h2>What is real</h2><p>Ten Past Ten is a university database project. It works from the first click to the last order, but nothing is sold, no bank is called and no parcel is sent. The watches exist. Their prices, their stock and the hour we gave them are ours. The sizes are the makers’ figures as far as we know them, so check with the maker before you trust a millimetre. None of these makers has anything to do with this shop.</p></section>
        <section><h2>The letters</h2><p>The large letters are called Ten Past Ten too. We drew them for this shop, with thin and thick lines like the hands of a dress watch. The text you are reading is <Out to="https://fonts.google.com/specimen/Instrument+Sans">Instrument Sans</Out> by Rodrigo Fuenzalida and Jordan Egstad, under the SIL Open Font Licence.</p></section>
        <section><h2>The tools</h2><p>React and Vite for the pages, three.js for the models, Express for the server, and one SQLite database for everything the shop knows.</p></section>
        <section><h2>The pictures</h2><p>The photographs come from <Out to="https://unsplash.com/license">Unsplash</Out>, where {HOW_MANY} photographers let anybody use them. We only cut them to size. The large ones on the front page are by {SCENES[0]}, the one above the list is by {SCENES[1]}. The last picture of every watch is a 3D model that we built after the photographs, from the measures. It is a likeness, not a copy. The engraved back is a picture of ours as well.</p></section>
      </div>
      {shown.length > 0 && <section className="wrap about-wall" aria-labelledby="who"><h2 id="who">Who took what</h2><ul>{shown.map(p => <li key={p.id}><Link to={'/watches/' + p.slug}><span className="frame"><img src={p.image} alt="" width="800" height="1000" loading="lazy" /></span><b>{WHO[p.slug]}</b><span className="quiet">{p.name}</span></Link></li>)}</ul></section>}
    </main>
  );
}
