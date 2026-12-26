// The last picture of every watch: a model you can turn. It stands still until you touch it. Its own still picture waits there first, and stays when 3D is not possible.
import { useEffect, useRef, useState } from 'react';
import { hasGL, onFrame, useAwake, useCalm, useSeen } from '../../core/motion.js';
import { srcOf } from '../../core/pictures.js';

const letters = () => Promise.all(["500 20px 'Ten Past Ten Dial'", "700 20px 'Ten Past Ten Dial'", "600 20px 'Instrument Sans'"].map(f => document.fonts.load(f))).catch(() => {});
/** Quartz seconds jump once a second. A mechanical watch beats six or eight times. */
export const beatOf = p => /automatic|wound|hand|mechan/i.test(p.specs?.find(s => s.label === 'Movement')?.value || '') ? 6 : 1;
const VIEWS = [['Front', 0, .06], ['Half turned', -.44, .17], ['Side', -1.5, .1]];

/** `start` is false while the model is not needed yet. `room` is how many millimetres fit in the width and the height; the still picture is made for 88 by 100. */
export default function Turn({ slug, name, model, beat = 1, start = true, room = [88, 100], words = '', wrist, back = false, mine = false, dark = false, onDark, real = 0, tools = false, onFail, onBack, hint = 'Drag to turn', eager }) {
  const canvas = useRef(null), desk = useRef(null), fingers = useRef(new Map()), far = useRef(0), [box, seen] = useSeen(), awake = useAwake(), calm = useCalm(), [live, setLive] = useState(false), [touched, setTouched] = useState(false);
  const fit = () => { const d = desk.current, el = canvas.current; if (!d || !el?.clientWidth) return; const w = el.clientWidth, h = el.clientHeight; d.resize(w, h, devicePixelRatio, Math.min(w / room[0], h / room[1])); d.goSize = real ? real / d.scale : 1; };
  useEffect(() => {
    if (!start || !model) return; if (!hasGL()) { onFail?.(); return; } let gone = false, d, watch, wait; const el = canvas.current, lost = e => { e.preventDefault(); setLive(false); onFail?.(); };
    Promise.all([import('../fx/desk.js'), letters()]).then(([{ Desk }]) => {
      if (gone) return; d = desk.current = new Desk(el, { still: calm }); el.addEventListener('webglcontextlost', lost); d.put(model, { title: name, beat, wrist }); if (words) d.engrave(words); fit(); d.size = d.goSize; d.frame(.016); setLive(true);
      watch = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { fit(); d.frame(.016); }, 90); }); watch.observe(el);
    }).catch(() => { if (!gone) onFail?.(); });
    return () => { gone = true; clearTimeout(wait); watch?.disconnect(); el?.removeEventListener('webglcontextlost', lost); d?.dispose(); desk.current = null; setLive(false); };
  }, [start, slug, calm]); // eslint-disable-line
  useEffect(() => { if (live) desk.current?.engrave(words); }, [words, live]);
  useEffect(() => { if (live && wrist) desk.current?.wear(wrist); }, [wrist, live]);
  useEffect(() => { if (live && (back || desk.current?.goOpen)) desk.current.turnOver(back); }, [back, live]);
  useEffect(() => { if (live && (mine || desk.current?.run)) desk.current?.live(mine); }, [mine, live]);
  useEffect(() => { if (live) desk.current?.dark(dark); }, [dark, live]);
  useEffect(() => { if (live) fit(); }, [real, live]); // eslint-disable-line
  useEffect(() => live && seen && awake ? onFrame((t, dt) => { desk.current?.frame(dt); }) : undefined, [live, seen, awake]);

  const spread = () => { const [a, b] = [...fingers.current.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const down = e => { if (!live) return; e.currentTarget.setPointerCapture(e.pointerId); fingers.current.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.current.size === 2) far.current = spread(); desk.current.grab(); setTouched(true); };
  const move = e => { const f = fingers.current, p = f.get(e.pointerId); if (!p || !desk.current) return; f.set(e.pointerId, [e.clientX, e.clientY]); if (f.size === 2) { const d = spread(); desk.current.zoom(d / (far.current || d)); far.current = d; return; } if (f.size === 1) desk.current.drag(e.clientX - p[0], e.pointerType === 'mouse' ? e.clientY - p[1] : 0); };
  const up = e => { fingers.current.delete(e.pointerId); if (!fingers.current.size) desk.current?.drop(); };
  const key = e => { const d = desk.current, k = { ArrowLeft: [-26, 0], ArrowRight: [26, 0], ArrowUp: [0, -22], ArrowDown: [0, 22] }[e.key]; if (!d) return; if (k) { e.preventDefault(); d.drag(...k); d.speed = 0; } else if (e.key === '+' || e.key === '=') d.zoom(1.15); else if (e.key === '-') d.zoom(1 / 1.15); };
  useEffect(() => { const el = canvas.current, f = e => { if (!e.ctrlKey || !desk.current) return; e.preventDefault(); desk.current.zoom(Math.exp(-e.deltaY * .01)); }; el.addEventListener('wheel', f, { passive: false }); return () => el.removeEventListener('wheel', f); }, []);
  const look = (yaw, tip) => { const d = desk.current; if (back) onBack?.(false); d.goOpen = 0; d.goBig = 1; setTouched(true); d.face(yaw, tip); };
  return (
    <div ref={box} className="turn" data-live={live ? '' : undefined} data-touched={touched ? '' : undefined}>
      <img className="turn-still" style={{ width: `min(${(8800 / room[0]).toFixed(2)}cqw, ${(8800 / room[1]).toFixed(2)}cqh)` }} src={srcOf(`/watches/${slug}-3d.webp`)} alt={live ? '' : `3D model of ${name}`} width="800" height="1000" loading={eager ? 'eager' : 'lazy'} />
      <canvas ref={canvas} tabIndex={live ? 0 : -1} role="img" aria-label={live ? `${name} as a 3D model. Drag or use the arrow keys to turn it, plus and minus to change the size.` : undefined} aria-hidden={live ? undefined : 'true'} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} />
      {live && hint && !back && <p className="turn-hint" aria-hidden="true">{hint}</p>}
      {live && onDark && <button type="button" className="pill turn-light" aria-pressed={dark} onClick={() => onDark(!dark)}><i aria-hidden="true" />{dark ? 'Lights on' : 'Lights off'}</button>}
      {live && tools && <div className="turn-tools" role="group" aria-label="Views">{VIEWS.map(([text, yaw, tip]) => <button key={text} type="button" className="pill" onClick={() => look(yaw, tip)}>{text}</button>)}<button type="button" className="pill" aria-pressed={back} onClick={() => { setTouched(true); onBack?.(!back); }}>Back</button></div>}
    </div>
  );
}
