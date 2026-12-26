import { useEffect, useId, useMemo, useState } from 'react';
import { Link } from '../../core/router.jsx';
import { useWords } from '../fit.js';
import Photo from './Photo.jsx';

const IDEAS = ['You are early. You are always early.', 'Look up now and then.', 'Home by seven.', 'Ask me again in ten years.'];
let pen;
/** The largest letters with which the words still fit inside a circle of 62 percent. Answers the lines and their size in percent of the disc. */
function setIn(text) {
  pen ||= document.createElement('canvas').getContext('2d'); pen.font = "500 100px 'Ten Past Ten Dial', 'Century Gothic', sans-serif"; const wide = t => pen.measureText(t).width / 100;
  // A word that is wider than the disc is cut in pieces.
  const words = text.trim().split(/\s+/).flatMap(w => w.length > 16 ? w.match(/.{1,12}/gu) : [w]); let best = { size: 0, lines: words };
  for (const room of [56, 50, 44, 38, 31, 24]) for (let s = 15; s > Math.max(3, best.size); s -= .25) {
    const lines = []; for (const w of words) { const last = lines[lines.length - 1], next = last ? last + ' ' + w : w; if (last && wide(next) * s <= room) lines[lines.length - 1] = next; else lines.push(w); }
    if (lines.every((l, i) => { const y = Math.abs(i - (lines.length - 1) / 2) * s * 1.16 + s * .42; return y < 29 && wide(l) * s <= 2 * Math.sqrt(29 * 29 - y * y); })) { best = { size: s, lines }; break; }
  }
  return best;
}
/** The gold back of a watch that lies face down on leather, with words cut into it. They get smaller as there are more of them. */
export function CaseBack({ words, empty = '', sizes = '(max-width: 900px) 100vw, 50vw' }) {
  const [ready, setReady] = useState(false), { size, lines } = useMemo(() => setIn(words || empty), [words, empty, ready]);
  useEffect(() => { let on = true; document.fonts.load("500 20px 'Ten Past Ten Dial'").then(() => { if (on) setReady(true); }, () => {}); return () => { on = false; }; }, []);
  return <div className="caseback"><Photo name="back" widths={[900, 1600]} ratio={1600 / 1810} sizes={sizes} /><div className="caseback-in"><p style={{ fontSize: size + 'cqw' }} data-none={words ? undefined : ''}>{lines.map((l, i) => <span key={i}>{l} </span>)}</p></div></div>;
}
/** Your own words, tried out on the metal. The page of every watch picks them up from here. */
export default function Engrave() {
  const [words, setWords] = useWords(), id = useId();
  return (
    <section className="engrave" id="engrave" aria-labelledby="engrave-title">
      <div className="engrave-text">
        <h2 id="engrave-title">Say it on the back</h2>
        <p className="lead">Everyone sees the front of a watch. Up to 80 letters go on the other side, for the one person who takes it off at night.</p>
        <div className="field"><label htmlFor={id}>Your words</label><input id={id} value={words} maxLength="80" autoComplete="off" placeholder="For the late shift" onChange={e => setWords(e.target.value)} /></div>
        <div className="pills" role="group" aria-label="Ideas">{IDEAS.map(t => <button key={t} type="button" className="pill" onClick={() => setWords(t)}>{t}</button>)}</div>
        <p className="quiet">{words ? 'We keep these words for you until you have chosen a watch.' : 'Engraving is EGP 250, on any watch.'}</p>
        <Link className="btn btn-main" to="/watches">Choose the watch</Link>
      </div>
      <CaseBack words={words} empty="For the late shift" />
    </section>
  );
}
