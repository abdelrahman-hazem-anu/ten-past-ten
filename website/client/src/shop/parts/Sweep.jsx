// A photograph that changes the way a hand goes round: the picture stands still, the hand leaves the next one behind it.
import { useEffect, useRef, useState } from 'react';
import { calm } from '../../core/motion.js';

/** The larger file of a photograph is still the same photograph: it takes its place without a hand. */
const one = file => file.replace('-large.webp', '.webp');
export default function Sweep({ src, alt = '', children, ...img }) {
  const [now, setNow] = useState({ src, alt }), [next, setNext] = useState(null), front = useRef(src);
  useEffect(() => {
    if (src === front.current) return; let on = true; const i = new Image(); i.src = src;
    i.decode().catch(() => {}).then(() => { if (!on) return; const same = one(src) === one(front.current); front.current = src; if (calm() || same) { setNow({ src, alt }); setNext(null); } else { setNext(was => { if (was) setNow(was); return { src, alt }; }); } });
    return () => { on = false; };
  }, [src, alt]);
  return (
    <span className="sweep"><img src={now.src} alt={next ? '' : now.alt} width="800" height="1000" {...img} />
      {next && <><span key={next.src} className="sweep-next" onAnimationEnd={() => { setNow(next); setNext(null); }}><img src={next.src} alt={next.alt} width="800" height="1000" /></span><i key={'hand' + next.src} className="sweep-hand" aria-hidden="true" /></>}{children}
    </span>
  );
}
