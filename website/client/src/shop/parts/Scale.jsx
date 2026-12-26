// A watch on a real wrist, a slider for yours, and a row of watches drawn to one scale, from the smallest to the largest.
import { useMemo } from 'react';
import { Link } from '../../core/router.jsx';
import { fitOf, TYPICAL, useWrist } from '../fit.js';
import { Watch2D } from './Outline.jsx';
import Photo from './Photo.jsx';
import WristSlider from './WristSlider.jsx';

const ROW = 12;
export default function Scale({ items }) {
  const [wrist, setWrist] = useWrist(), all = useMemo(() => items.filter(p => p.model?.high && (p.model.dial !== undefined || p.model.digital)).sort((a, b) => a.model.wide - b.model.wide || a.model.high - b.model.high), [items]); if (all.length < 3) return null;
  // Twelve of them, spread evenly from one end to the other.
  const some = all.length <= ROW ? all : Array.from({ length: ROW }, (_, i) => all[Math.round(i * (all.length - 1) / (ROW - 1))]), good = all.filter(p => fitOf(p.model, wrist || TYPICAL).id !== 'over').length, n = p => String(Math.round(p.model.wide)), onArm = items.find(p => p.slug === 'blackbay');
  return (
    <section className="scale" aria-labelledby="scale-title"><div className="wrap">
      <div className="scale-top">
        <Link className="shot" to={onArm ? '/watches/' + onArm.slug : '/wrist'}><span className="frame"><Photo name="wrist" widths={[720, 1400]} ratio={4 / 5} sizes="(max-width: 760px) 100vw, 38vw" alt="A steel diving watch on a wrist, between a striped shirt sleeve and the shadows of palm leaves" /></span>{onArm && <><span className="shot-name">{onArm.name}</span><span className="shot-price num">{onArm.model.wide} mm wide</span><span className="shot-maker">{onArm.maker}, on a wrist of about 18 cm</span></>}</Link>
        <div className="scale-text"><h2 id="scale-title">From {n(all[0])} to {n(all[all.length - 1])} millimetres</h2><p className="lead" aria-live="polite">{wrist ? `${good} of our ${all.length} watches stay on a wrist of ${wrist} cm from end to end. The ones that hang over the edge step back.` : 'A watch that is right for one arm hangs over the edge of another. Tell us about yours, and the ones that are too large step back.'}</p><WristSlider wrist={wrist} setWrist={setWrist} id="scale-wrist" /><Link className="btn" to="/wrist">Lay one on your wrist</Link></div>
      </div>
      <ul className="scale-row">{some.map(p => { const m = p.model, w = m.wide + 9, h = m.high + 20, fit = fitOf(m, wrist); return <li key={p.id} data-fit={fit?.id} style={{ '--w': w, '--h': h }}><Link to={'/watches/' + p.slug} aria-label={`${p.name} by ${p.maker}, ${m.wide} millimetres wide${fit ? ', ' + fit.title.toLowerCase() : ''}`}><svg viewBox={`${-m.wide / 2 - 3} ${-h / 2} ${w} ${h}`} aria-hidden="true"><Watch2D model={m} strap={10} /></svg><span className="num" aria-hidden="true">{n(p)}</span></Link></li>; })}</ul>
    </div></section>
  );
}
