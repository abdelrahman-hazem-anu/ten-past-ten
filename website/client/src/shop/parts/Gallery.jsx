// The pictures of one watch: photographs first, and as the last one a 3D model you can turn. Around them runs the minute track, with the watch's own time on it.
import { useEffect, useRef, useState } from 'react';
import { plain, srcOf } from '../../core/pictures.js';
import { useMedia } from '../../core/motion.js';
import { block, hourDeg, minuteDeg } from '../fx/sweep.js';
import { clock, minuteOf } from '../time.js';
import Rim from './Rim.jsx';
import Sweep from './Sweep.jsx';
import Turn, { beatOf } from './Turn.jsx';

/** Has it paint that glows, or a display with a light? */
const glows = m => !!(m.digital || m.hands?.lume || m.marks?.some(([kind]) => ['block', 'dot', 'pill', 'tri'].includes(kind)));
const big = file => /^\/watches\/[\w-]+\.webp$/.test(plain(file) || '') ? file.replace('.webp', '-large.webp') : file;
export default function Gallery({ product: p, model, full, shot, setShot, back, setBack, words, wrist }) {
  const photos = full && p.images.length ? p.images : [{ file: p.image, alt: p.imageAlt }], last = photos.length, on3d = !!model && shot === last, phone = useMedia('(max-width: 900px)'), rim = phone ? 16 : 26;
  const win = useRef(null), [size, setSize] = useState(null), [flat, setFlat] = useState(false), [asked, setAsked] = useState(false), [near, setNear] = useState(null), [mine, setMine] = useState(false), [dark, setDark] = useState(false), swipe = useRef(null), min = minuteOf(p);
  useEffect(() => { const el = win.current, f = () => setSize({ w: el.clientWidth, h: el.clientHeight }); f(); const o = new ResizeObserver(f); o.observe(el); return () => o.disconnect(); }, []);
  useEffect(() => { if (on3d) setAsked(true); else setDark(false); setNear(null); }, [on3d, shot]);
  const photo = photos[Math.min(shot, last - 1)], point = e => { const r = win.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; }, go = d => { const n = last + (model ? 1 : 0); setShot((shot + d + n) % n); };
  // A finger that slides sideways goes to the next picture. A press comes closer, another one steps back.
  const down = e => { swipe.current = [e.clientX, e.clientY]; }, up = e => { const s = swipe.current; swipe.current = null; if (!s) return; const dx = e.clientX - s[0], dy = e.clientY - s[1]; if (!near && Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1); else if (Math.hypot(dx, dy) < 8) setNear(near ? null : point(e)); };
  return (
    <div className="gallery" data-3d={on3d ? '' : undefined} data-dark={dark ? '' : undefined}>
      <div className="gallery-main" style={{ '--rim': rim + 'px' }}><img key={photo.file} className="gallery-glow" src={photo.file} alt="" aria-hidden="true" /><div className="gallery-window" ref={win}>
        <button type="button" className="gallery-photo" data-near={near ? '' : undefined} aria-label={near ? 'Step back' : `Come closer: ${photo.alt || p.name}`} tabIndex={on3d ? -1 : 0} style={near ? { '--x': near[0] + '%', '--y': near[1] + '%' } : undefined} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { swipe.current = null; }} onPointerMove={e => { if (near && (e.pointerType === 'mouse' || e.buttons)) setNear(point(e)); }} onClick={e => { if (!e.detail) setNear(near ? null : [50, 50]); }}>
          <Sweep src={size && size.w * devicePixelRatio > 820 || near ? big(photo.file) : photo.file} alt={photo.alt || p.name} fetchpriority="high" draggable="false" />
        </button>
        {model && asked && <div className="gallery-turn" hidden={!on3d}>{flat ? <div className="turn"><img className="turn-still" style={{ width: '100%' }} src={srcOf(`/watches/${p.slug}-3d.webp`)} alt={`3D model of ${p.name}`} width="800" height="1000" /></div> : <Turn slug={p.slug} name={p.name} model={model} beat={beatOf(p)} start={full} back={back} onBack={setBack} words={words} wrist={wrist} mine={mine} dark={dark} onDark={glows(model) ? setDark : undefined} tools onFail={() => setFlat(true)} eager />}</div>}
        {size && <Rim w={size.w} h={size.h} rim={rim}><path className="gallery-hour" d={block(hourDeg(min), size.w, size.h, 0, rim * .42, phone ? 5 : 7)} /><path className="gallery-minute" d={block(minuteDeg(min), size.w, size.h, 0, rim * .8, phone ? 1.8 : 2.6)} /></Rim>}
      </div></div>
      <div className="thumbs" role="group" aria-label="Pictures">
        {photos.map((i, n) => <button key={i.file} type="button" aria-pressed={shot === n} aria-label={`Picture ${n + 1}: ${i.alt || p.name}`} onClick={() => setShot(n)}><img src={i.file} alt="" width="800" height="1000" loading="lazy" /></button>)}
        {model && <button type="button" className="thumb-3d" aria-pressed={on3d} aria-label="Last picture: a 3D model you can turn" onClick={() => setShot(last)}><img src={srcOf(`/watches/${p.slug}-3d.webp`)} alt="" width="800" height="1000" loading="lazy" /><span className="num">3D</span></button>}
      </div>
      <div className="gallery-say">{on3d ? flat ? <p>A model of this watch. Turning it needs 3D, which this browser has switched off.</p> : <><p>A 3D model, made by us after the photographs. Drag to turn it.</p><button type="button" className="btn-plain" aria-pressed={mine} onClick={() => setMine(!mine)}>{mine ? `Back to ${clock(610)}` : 'Show my time'}</button></> : <p>{near ? 'Press again to step back.' : 'Press the photograph to come closer.'}</p>}</div>
    </div>
  );
}
