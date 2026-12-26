// A watch on a wrist, seen from above and drawn in millimetres. After holding a bank card against the screen it can be shown in its true size.
import { useEffect, useId, useRef, useState } from 'react';
import { Icon, icons } from '../../common/bits.jsx';
import { Sheet } from '../../core/dialog.jsx';
import { useMedia } from '../../core/motion.js';
import { across, CARD_HIGH, CARD_WIDE, fitOf, TYPICAL, useTrueSize } from '../fit.js';
import { Watch2D } from './Outline.jsx';

/** The arm: a little narrower at the wrist than towards the hand and the elbow. */
function Arm({ w, long }) { const a = w / 2, L = long / 2; return <path className="arm" d={`M${-L}-${a * 1.22}C${-L * .5}-${a * 1.02} -14-${a} 0-${a}S${L * .55}-${a * 1.03} ${L}-${a * 1.3}V${a * 1.3}C${L * .55} ${a * 1.03} 14 ${a} 0 ${a}S${-L * .5} ${a * 1.02} ${-L} ${a * 1.22}Z`} />; }
export function Calibrate({ open, onClose, px, setPx }) {
  const small = useMedia('(max-width: 700px)'), [v, setV] = useState(px || (small ? 5.9 : 4)), id = useId(); useEffect(() => { if (open) setV(px || (small ? 5.9 : 4)); }, [open]); // eslint-disable-line
  // On a phone the card stands upright and only its top is drawn, so that the slider and the button stay in sight.
  const w = small ? CARD_HIGH : CARD_WIDE, tall = small ? CARD_WIDE : CARD_HIGH, h = small ? 38 : tall;
  return (
    <Sheet open={open} onClose={onClose} label="True size" className="low-sheet card-sheet"><div className="low-in">
      <div className="bag-head"><h2>Hold a bank card here</h2><button type="button" className="close" onClick={onClose} aria-label="Close"><Icon d={icons.close} /></button></div>
      <p className="lead">{small ? 'All bank cards are equally wide. Lay yours upright on the drawing, and slide until the two match.' : 'Every bank card in the world has the same size. Slide until the drawing is as big as yours, and we know how large a millimetre is on this screen.'}</p>
      <div className="card-spot"><svg style={{ width: w * v, height: h * v }} viewBox={`0 0 ${w} ${h}`} aria-hidden="true"><rect x=".4" y=".4" width={w - .8} height={tall - .8} rx="3.200" /><rect className="chip" x={small ? 21 : 9} y={small ? 11 : 20} width="11.500" height="9" rx="1.400" /></svg></div>
      <div className="wrist-slide"><div className="wrist-top"><label htmlFor={id}>Size of the drawing</label></div><input id={id} type="range" min={small ? 4 : 2.4} max={small ? 7.4 : 8} step="0.01" value={v} onChange={e => setV(+e.target.value)} /></div>
      <button type="button" className="btn btn-main" onClick={() => { setPx(v); onClose(); }}>It fits my card</button>
    </div></Sheet>
  );
}
/** The arm goes across the whole width of the screen, so it never ends anywhere. */
export default function OnWrist({ product, wrist }) {
  const [px, setPx] = useTrueSize(), [real, setReal] = useState(false), [ask, setAsk] = useState(false), m = product.model, W = across(wrist || TYPICAL), fit = fitOf(m, wrist || TYPICAL), narrow = useMedia('(max-width: 700px)'), long = narrow ? 96 : 300, high = Math.max(W * 1.34, m.high) + 18, view = useRef(null), [half, setHalf] = useState(0), scale = real && px;
  useEffect(() => { const el = view.current, o = new ResizeObserver(() => setHalf(el.clientWidth / 2)); o.observe(el); return () => o.disconnect(); }, []);
  // In true size a phone shows about 65 millimetres, so the measures move closer to the watch, or stay away when there is no room.
  const room = scale && half ? Math.min(long / 2, half / px) : long / 2, right = Math.min(m.wide / 2 + 11, room - 4), left = -Math.min(m.wide / 2 + 11.5, room - 4), tight = room - right < 8, at = side => tight ? { x: side * (room - 1.5), style: { textAnchor: side > 0 ? 'end' : 'start' } } : { x: side > 0 ? right : left };
  // Turned a quarter, because the arm lies across the screen.
  return (
    <div className="onwrist" data-real={scale ? '' : undefined}>
      <div className="onwrist-view" ref={view}><svg style={scale ? { width: long * px, height: high * px, maxWidth: 'none', maxHeight: 'none' } : undefined} viewBox={`${-long / 2} ${-high / 2} ${long} ${high}`} role="img" aria-label={`${product.name} on a wrist of ${wrist || TYPICAL} centimetres: ${fit.title.toLowerCase()}`}>
        <Arm w={W} long={long} /><Watch2D model={m} strap={Math.max(1, (W - m.high) / 2 + 1.5)} />
        {room >= m.wide / 2 + 8 && <g className="onwrist-mm"><path d={`M${right - 2.5} ${-m.high / 2}h5M${right} ${-m.high / 2}V${m.high / 2}M${right - 2.5} ${m.high / 2}h5`} /><text {...at(1)} y={-m.high / 2 - 2.6}>{Math.round(m.high)} mm</text><path d={`M${left - 2.5} ${-W / 2}h5M${left} ${-W / 2}V${W / 2}M${left - 2.5} ${W / 2}h5`} /><text {...at(-1)} y={-W / 2 - 4.5}>{Math.round(W)} mm</text></g>}
      </svg></div>
      <div className="row"><button type="button" className="btn btn-small" aria-pressed={!!scale} onClick={() => { if (!px) { setAsk(true); setReal(true); } else setReal(!real); }}>{scale ? 'Back to the whole drawing' : 'Show it in true size'}</button>{px > 0 && <button type="button" className="btn-plain" onClick={() => setAsk(true)}>Measure again</button>}</div>
      <Calibrate open={ask} onClose={() => setAsk(false)} px={px} setPx={setPx} />
    </div>
  );
}
