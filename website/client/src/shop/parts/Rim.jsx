// The minute track of a rectangular dial, drawn around whatever stands in it. 60 ticks, at the places where a real hand would point.
import { memo } from 'react';
import { edge } from '../fx/sweep.js';

/** A tick stands straight on its side of the frame, never slanted, as on the old rectangular watches. */
export function ticks(w, h, from, to, minutes) {
  return minutes.map(m => { const [x, y] = edge(m * 6, w, h), side = Math.abs(Math.abs(x) - w / 2) < .01; return side ? `M${(x + Math.sign(x) * from).toFixed(1)} ${y.toFixed(1)}h${Math.sign(x) * (to - from)}` : `M${x.toFixed(1)} ${(y + Math.sign(y) * from).toFixed(1)}v${Math.sign(y) * (to - from)}`; }).join('');
}
const ALL = Array.from({ length: 60 }, (_, i) => i), FIVES = ALL.filter(m => m % 5 === 0), REST = ALL.filter(m => m % 5);

/** `rim` is how wide the frame is. Children are drawn in the same space, with 0,0 in the middle. */
const Rim = memo(function Rim({ w, h, rim, children }) {
  const long = rim * .42;
  return (
    <svg className="rim" width={w + rim * 2} height={h + rim * 2} viewBox={`${-w / 2 - rim} ${-h / 2 - rim} ${w + rim * 2} ${h + rim * 2}`} aria-hidden="true">
      <path className="rim-thin" d={ticks(w, h, rim * .22, rim * .22 + long * .7, REST)} /><path className="rim-thick" d={ticks(w, h, rim * .22, rim * .22 + long, FIVES)} />
      {children}
    </svg>
  );
});
export default Rim;
