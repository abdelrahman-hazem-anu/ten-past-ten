// Puts a watch together from its entry in server/seed/models.js. Millimetres: the dial looks along +z, twelve o'clock is +y and the crown +x.
import { outline } from './shape.js';
import { CanvasTexture, CatmullRomCurve3, CircleGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, TubeGeometry, Vector3 } from 'three';
import { paint } from './face.js';
import { bevelled, blade, circle, cut, folds, loft, plate, soft, sweep, TAU, teeth, wedge } from './forge.js';
import { beaten, crystal, crystals, dial as dialSkin, lume, metal, picture, shine } from './metal.js';
import { strap } from './straps.js';

const at = minutes => minutes / 60 * TAU, polygon = (n, r, turn = 0) => a => r * Math.cos(Math.PI / n) / Math.cos((((a - turn) % (TAU / n)) + TAU / n) % (TAU / n) - Math.PI / n);
const painted = color => new MeshStandardMaterial({ color, roughness: .42, metalness: .05, envMapIntensity: .8 }), geometry = x => x.geometry && !x.isObject3D ? x.geometry() : x;
/** Is a paint dark? Decides whether the wall between dial and glass is black or steel. */
const isDark = list => { const c = list.find(e => ['fill', 'sun', 'grain', 'waffle', 'leaf', 'pearl'].includes(e[0]))?.[1] || '#000'; const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 110; };

// Hands, from the tail to the tip: [share of the length, share of the half width].
const HANDS = {
  baton: [[-.2, .8], [.94, 1], [1, .4]], needle: [[-.26, 1.5], [0, 1.2], [1, .35]], pencil: [[-.18, .55], [.10, .55], [.17, 1], [.88, 1], [1, .08]], diamond: [[-.3, 2.6], [-.12, 1.6], [.80, .9], [.85, 3.4], [.93, .9], [1, .4]], lolly: [[-.3, 1.2], [0, 1.2], [1, .4]],
  arrow: [[-.18, .7], [.60, .75], [.601, 1.9], [1, .05]], syringe: [[-.18, .42], [.10, .42], [.17, 1], [.80, 1], [.86, .24], [1, .10]], dauphine: [[-.24, .08], [0, 1], [1, .04]], leaf: [[-.2, .45], [0, .4], [.45, 1], [.9, .36], [1, .06]], sword: [[-.14, .42], [.12, .36], [.42, .5], [.76, 1], [1, .05]], frame: [[-.2, .8], [.94, 1], [1, .4]],
  mercedes: [[-.2, .85], [.88, .85], [1, .08]], snow: [[-.2, .85], [.50, .85], [.66, 3.3], [.82, .85], [.90, .85], [1, .10]], hollow: [[-.16, .55], [.06, .34], [.68, 1], [.76, 1], [1, .06]],
};
const FILL = { pencil: [.20, .86, .60], arrow: [.12, .58, .42], syringe: [.20, .78, .62], sword: [.36, .92, .74], frame: [.42, .9, .56], baton: [.3, .9, .5] };        // where the paint that glows sits: from, to, share of the width

export class Watch extends Group {
  constructor(m, { title = '', pixels = 1024 } = {}) {
    super(); this.m = m; this.px = pixels; this.title = title; this.kept = []; this.glows = new Set(); const W = this.W = m.wide / 2, T = m.thick;
    this.edge = m.edge ? outline(m.edge) : circle(W); this.pane = m.pane && outline(m.pane);
    const z = this.z = { back: -T * .54, low: -T * .34, high: T * .11, top: T * .35 }; z.dial = z.top - Math.min(2.4, T * .19) - .15;
    this.body = new Group(); this.belt = new Group(); this.add(this.body, this.belt); this.case(); if (m.digital) this.display(); else { if (this.pane) this.frame(); else this.bezel(); this.dial(); this.hands(); this.glass(); }
    this.knobs(); this.lugs(); this.back(''); this.long = 66; this.open = 0; this.strap = null; this.fit(66, 0); this.time(10, 9, 36);
  }
  put(shape, skin, { x = 0, y = 0, z = 0, turn = 0, into = this.body, shade = true, take = true } = {}) { const o = new Mesh(geometry(shape), skin); o.position.set(x, y, z); o.rotation.z = -turn; o.castShadow = shade; o.receiveShadow = take; into.add(o); if (skin.userData.night) this.glows.add(skin); return o; }
  /** The lamp is out from 0 to 1: the glowing paint and the lit display take over. */
  night(k) { for (const s of this.glows) s.emissiveIntensity = s.userData.night * k; }

  case() {
    const { m, z, W, edge } = this, side = { side: 16 }, face = metal(m.tone, { u: 3, v: 3 }), bright = shine(m.tone);
    this.put(loft(edge, [[0, z.back + 1, circle(W * .74)], [W * .2, z.back + 1]], side), bright); this.put(loft(edge, [[W * .2, z.back + 1], [1.3, z.low]], side), bright); this.put(loft(edge, [[1.3, z.low], [0, z.low + 1.1]], side), bright);
    this.put(loft(edge, [[0, z.low + 1.1], [0, z.high - .55]], side), m.tone === 'steel' && !m.digital ? metal('brushed', { u: 1, v: 1 }) : face);
    if (m.digital || this.pane) return; this.put(loft(edge, [[0, z.high - .55], [.6, z.high]], side), bright); this.put(loft(edge, [[.6, z.high], [0, z.high, circle(m.dial + m.ring.w - .9)]], { flat: W }), face);
  }
  bezel() {
    const { m, z } = this, { ring } = m, w = ring.w, r = m.dial + w, h = z.top - z.high, c = circle(r), tone = ring.tone || m.tone, skin = shine(tone), a = z.high - .05;
    if (ring.kind === 'smooth') { const up = z.top; this.put(loft(c, [[0, a], [0, z.high + h * .34], [w * .14, z.high + h * .7], [w * .36, up - .06], [w * .56, up], [w * .76, up - .08], [w, up - .55]], { round: true, side: 16 }), skin); }
    if (ring.kind === 'slope') { this.put(loft(c, [[0, a], [0, z.high + h * .35], [.3, z.high + h * .5]], { side: 16 }), skin); this.put(loft(c, [[.3, z.high + h * .5], [w - .35, z.top]], { side: 30 }), metal(ring.tone || 'brushed', { u: 1, v: 1 })); this.put(loft(c, [[w - .35, z.top], [w, z.top - .5]]), skin); }
    if (ring.kind === 'insert') {
      const grip = ring.teeth ? teeth(c, ring.teeth, .55) : ring.scallop ? teeth(c, ring.scallop, .9) : c, lip = z.high + h * .74, seg = ring.teeth ? ring.teeth * 5 : 192, inner = w - .42;
      this.put(loft(grip, [[0, a], [0, lip - .5], [.25, lip - .12]], { seg }), skin); this.put(loft(grip, [[.25, lip - .12], [.62, lip, c]], { seg }), skin);
      const map = picture(paint(ring.paint, this.px)); this.kept.push(map); this.put(loft(c, [[.62, lip], [inner, z.top - .04]], { flat: r }), new MeshStandardMaterial({ map, roughness: ring.metal ? .2 : tone === 'ceramic' ? .5 : .24, metalness: ring.metal ? 1 : .1, envMapIntensity: ring.metal ? 1.1 : .8 }), { shade: false });
      this.put(loft(c, [[inner, z.top - .04], [inner + .16, z.top + .07], [w, z.top - .5]]), skin);
    }
    if (ring.kind === 'flute') {      // a polished ring of folds
      const deep = .42, low = z.high + h * .42, r1 = r - w * .74; this.put(loft(circle(r - deep * .7), [[0, a], [0, low]], { seg: 120 }), skin); this.put(folds(ring.n, r, low, r1, z.top - .02, deep), skin); this.put(loft(circle(r1), [[-.05, z.top - .22], [.12, z.top + .02], [w * .26, z.top - .5]], { round: true, seg: 120 }), skin);
    }
    if (ring.kind === 'eight') {      // eight sides, hammered or engraved
      const k = Math.cos(Math.PI / 8), o = polygon(8, r / k, Math.PI / 8), i = circle(m.dial + .95), low = z.high + h * .5; let top = ring.hammer ? beaten(tone) : metal(tone); if (ring.paint) { const map = picture(paint(ring.paint, this.px)); this.kept.push(map); top = new MeshStandardMaterial({ map, roughness: .32, metalness: .95, envMapIntensity: 1.05 }); }
      this.put(loft(o, [[0, a], [0, low]], { seg: 320 }), skin); this.put(loft(o, [[0, low], [.45, low + h * .16]], { seg: 320 }), skin); this.put(loft(o, [[.45, low + h * .16], [0, z.top, i]], { seg: 320, flat: r }), top, { shade: false }); this.put(loft(i, [[0, z.top], [.3, z.top + .04], [.95, z.top - .5]], { round: true }), skin);
    }
    if (ring.kind === 'stones') {      // two rows of cut glass
      this.put(loft(c, [[0, a], [0, z.high + h * .5], [.3, z.high + h * .72], [w * .5, z.top - .2], [w - .5, z.top - .1], [w, z.top - .5]], { round: true, side: 16 }), skin); const stone = loft(circle(.92), [[0, 0], [.12, .22], [.42, .46]], { top: true, seg: 8 }).geometry(), glass = crystals(), q = new Matrix4(), turnOf = new Matrix4();
      for (const [n, d] of [[62, r - 1.15], [54, r - 3.1]]) { const o = new InstancedMesh(stone, glass, n); for (let i = 0; i < n; i++) { const t = (i + (n === 54 ? .5 : 0)) / n * TAU; q.makeRotationZ(-t + (i * 2.4) % 1); q.multiply(turnOf.makeRotationX(((i * 7) % 5 - 2) * .06)); q.setPosition(Math.sin(t) * d, Math.cos(t) * d, z.top - (n === 62 ? .32 : .16)); o.setMatrixAt(i, q); } o.castShadow = false; o.receiveShadow = true; this.body.add(o); }
    }
    if (ring.kind === 'claws') {
      this.put(loft(c, [[0, a], [0, z.high + h * .55], [.25, z.high + h * .75]], { side: 16 }), skin); this.put(loft(c, [[.25, z.high + h * .75], [w - .3, z.top], [w, z.top - .5]]), skin);
      for (const m_ of [7.6, 22.4, 37.6, 52.4]) { const t = at(m_), d = r + 1.35, o = { x: Math.sin(t) * d, y: Math.cos(t) * d, turn: t }; this.put(loft(plate(7.6, 4.6, .5), [[0, z.high - .3], [0, z.high + .16], [.2, z.high + .32]], { points: true, top: true }), skin, o); this.put(loft(plate(5, 2.2, .3), [[0, z.high + .3], [.1, z.high + .38]], { points: true, top: true }), metal(m.tone), { ...o, y: Math.cos(t) * (d + .25), x: Math.sin(t) * (d + .25) }); }
    }
    if (ring.kind === 'screws') {
      this.put(loft(c, [[0, a], [0, z.high + h * .55], [.4, z.high + h * .78]], { side: 16 }), skin); this.put(loft(c, [[.4, z.high + h * .78], [w - .4, z.top]]), metal(tone)); this.put(loft(c, [[w - .4, z.top], [w, z.top - .6]]), skin); const steel = shine('gun'), dark = painted('#08090d');
      for (let i = 0; i < 8; i++) { const t = (i + .5) / 8 * TAU, d = r - w * .5, o = { x: Math.sin(t) * d, y: Math.cos(t) * d, z: z.high + h * .88 }; this.put(loft(circle(.95), [[0, 0], [0, .16], [.12, .26]], { top: true, seg: 28 }), steel, o); this.put(loft(plate(1.5, .24, .05), [[0, .2], [0, .28]], { points: true, top: true }), dark, { ...o, turn: t * 1.7 }); }
    }
    if (ring.kind === 'facet') { const n = 14, glass = shine(tone), a2 = polygon(n, r), b2 = polygon(n, r, Math.PI / n), seg = n * 14; glass.roughness = .06; glass.envMapIntensity = 1.3; this.put(loft(a2, [[0, a], [0, z.high + h * .4], [w * .34, z.top - .1, b2]], { seg }), glass); this.put(loft(b2, [[w * .34, z.top - .1], [w * .72, z.top, a2], [w, z.top - .55, c]], { seg }), glass); }
    this.put(loft(circle(m.dial), [[0, z.top - .5], [.02, z.dial]]), isDark(m.face) ? shine('dark') : metal('brushed', { u: 1, v: 1 }), { shade: false });         // the wall down to the dial
  }
  /** A watch that is not round: the case slopes up to a window of its own shape. */
  frame() {
    const { m, z, edge, pane } = this, h = z.top - z.high, bright = shine(m.tone); this.put(loft(edge, [[0, z.high - .55], [0, z.high + h * .3], [.5, z.high + h * .56]], { side: 16, seg: 240 }), bright); this.put(loft(edge, [[.5, z.high + h * .56], [-1, z.top, pane]], { seg: 240 }), bright);
    this.put(loft(pane, [[-1, z.top], [-.45, z.top + .05], [0, z.top - .45]], { seg: 240 }), bright); this.put(loft(pane, [[0, z.top - .45], [.03, z.dial]], { seg: 240 }), isDark(m.face) ? shine('dark') : bright, { shade: false });
  }
  dial() {
    const { m, z } = this, list = m.face.map(e => e[0] === 'sub' ? [...e.slice(0, 4), { ...e[4], hand: undefined }] : e); this.small = [];
    for (const [kind, hours, r, s, , tone] of m.marks || []) if (kind === 'number') { const what = Object.fromEntries(hours.map(h => [h * 5, String(h || 12)])); list.push(['nums', r - .006, s, 'rgba(40,28,8,.45)', what, 'own'], ['nums', r, s, tone === 'gold' ? '#a8792c' : '#333', what, 'own']); }
    const sheet = (paints, up, skin) => { const map = picture(paint(paints, this.px)); this.kept.push(map); return this.put(this.pane ? loft(this.pane, [[.02, 0]], { top: true, flat: m.dial, seg: 240 }) : new CircleGeometry(m.dial, 96), skin(map), { z: z.dial + up, shade: false }); };
    if (m.works) { sheet([['works', 0]], -1.5, map => dialSkin(map, .25, { rough: .3 })); sheet([['works', 1]], -.55, map => dialSkin(map, .35, { rough: .3, cut: true })).castShadow = true; }
    if (m.heart) { const [x, y, r] = m.heart, map = picture(paint([['heart', 0, 0, .92]], 512)); this.kept.push(map); this.put(new CircleGeometry(r * m.dial * 1.02, 48), dialSkin(map, .2, { rough: .32 }), { x: x * m.dial, y: y * m.dial, z: z.dial - 1.3, shade: false }); this.put(loft(circle(r * m.dial), [[0, .1], [0, -1.35]], { seg: 60 }), shine('steel'), { x: x * m.dial, y: y * m.dial, z: z.dial, shade: false }); this.put(loft(circle(r * m.dial + .3), [[0, 0], [0, .12], [.14, .2], [.3, .06]], { seg: 60 }), shine('steel'), { x: x * m.dial, y: y * m.dial, z: z.dial }); }
    sheet(list, 0, map => dialSkin(map, m.sun || 0, { cut: m.works || m.heart }));
    for (const [, x, y, r, o] of m.face.filter(e => e[0] === 'sub' && e[4].hand !== undefined)) { const R = r * m.dial, hand = new Group(), skin = painted(o.tone); hand.position.set(x * m.dial, y * m.dial, z.dial + .12); this.put(blade(o.arrow ? [[-.2 * R, .05 * R], [.3 * R, .05 * R], [.301 * R, .13 * R], [.52 * R, .10 * R], [.62 * R, .01 * R]] : [[-.24 * R, .05 * R], [.8 * R, .025 * R]], { thick: .16, edge: .03 }), skin, { into: hand }); this.put(loft(circle(.1 * R), [[0, 0], [0, .24], [.03, .3]], { top: true, seg: 24 }), skin, { into: hand }); hand.rotation.z = -at(o.hand); this.body.add(hand); if (o.hand === 36) this.small.push(hand); }
    for (const [kind, hours, r, l, w = 0, tone = 'steel'] of m.marks || []) this.marks(kind, hours, this.pane ? t => this.pane(t) * r : () => r * m.dial, l * m.dial, w * m.dial, tone);
  }
  marks(kind, hours, far, l, w, tone) {
    const { m, z } = this, skin = shine(tone), glow = lume(m.hands.lume || '#f3f4ee', m.hands.glow);
    for (const h of hours) {
      const whole = Math.round(h), t = at(whole * 5), r = far(t), off = (h - whole) * TAU / 12 * r, o = { x: Math.sin(t) * r + Math.cos(t) * off, y: Math.cos(t) * r - Math.sin(t) * off, z: z.dial, turn: t };
      if (kind === 'baton') this.put(blade([[-l / 2, w / 2], [l / 2, w / 2]], { thick: .4, ridge: w > .8 ? .05 : .16, edge: .08 }), skin, o);
      if (kind === 'spear') this.put(blade([[-l / 2, w * .3], [l * .3, w / 2], [l / 2, w * .5]], { thick: .3, ridge: .25, edge: .05 }), skin, o);
      if (kind === 'block') { this.put(loft(plate(w, l, .14), [[0, 0], [0, .34], [.1, .42]], { points: true, top: true }), skin, o); this.put(loft(plate(w - .42, l - .42, .1), [[0, .38], [.05, .5]], { points: true, top: true }), glow, o); }
      if (kind === 'dot') { this.put(loft(circle(l / 2), [[0, 0], [0, .34], [.1, .42]], { top: true, seg: 40 }), skin, o); this.put(loft(circle(l / 2 - .22), [[0, .36], [.1, .5], [l * .2, .58]], { top: true, seg: 40, round: true }), glow, o); }
      if (kind === 'pill') { this.put(loft(plate(w, l, w / 2, 10), [[0, 0], [0, .34], [.1, .42]], { points: true, top: true }), skin, o); this.put(loft(plate(w - .44, l - .44, w / 2, 10), [[0, .36], [.1, .52]], { points: true, top: true }), glow, o); }
      if (kind === 'tri') { this.put(loft(wedge(l, l * 1.05), [[0, 0], [0, .34], [.08, .42]], { points: true, top: true }), skin, o); this.put(loft(wedge(l, l * 1.05), [[.2, .38], [.25, .5]], { points: true, top: true }), glow, o); }
      if (kind === 'stone') { const gem = crystals(); this.put(loft(circle(l / 2 + .2), [[0, 0], [.05, .3]], { top: true, seg: 40 }), shine('steel'), o); this.put(loft(circle(l / 2), [[0, .3], [l * .16, .7]], { top: true, seg: 8 }), gem, o); }
    }
  }
  hands() {
    const { m, z } = this, h = m.hands, D = m.dial; this.pointers = {};
    const make = (name, [kind, long, wide], tone, up, thick) => {
      const g = new Group(), L = long * D, w = wide * D / 2, skin = shine(tone), line = HANDS[kind].map(([y, k]) => [y * L, k * w]); g.position.z = z.dial + up; this.put(blade(line, { thick, ridge: ['dauphine', 'leaf'].includes(kind) ? thick * 1.3 : ['baton', 'needle'].includes(kind) ? thick * .4 : 0, edge: Math.min(.07, w * .3) }), skin, { into: g });
      if (h.lume && FILL[kind] && name !== 'second') { const [a, b, k] = FILL[kind], tip = kind === 'pencil' || kind === 'sword'; this.put(blade([[a * L, w * k * (kind === 'sword' ? .3 : 1)], ...(kind === 'sword' ? [[.74 * L, w * k]] : []), [b * L, w * k * (tip ? .5 : 1)]], { thick: .06, edge: .01 }), lume(h.lume, h.glow), { into: g, z: thick - .02, shade: false }); if (kind === 'arrow') this.put(blade([[.63 * L, w * 1.42], [.94 * L, w * .1]], { thick: .06, edge: .01 }), lume(h.lume, h.glow), { into: g, z: thick - .02, shade: false }); }
      if (kind === 'mercedes') { const y = .66 * L, R = w * 2.9, glow = lume(h.lume, h.glow), ringOf = (q, up_, skin_) => this.put(loft(circle(q), [[0, 0], [0, up_], [.05, up_ + .04]], { top: true, seg: 40 }), skin_, { into: g, y }); ringOf(R, thick, skin); ringOf(R - .26, thick + .03, glow); for (const q of [0, 20, 40]) { const o = this.put(blade([[0, .13], [R - .1, .13]], { thick: .07, edge: .01 }), skin, { into: g, y, z: thick + .03, shade: false }); o.rotation.z = -at(q); } this.put(blade([[.14 * L, w * .42], [y - R * .98, w * .42]], { thick: .06, edge: .01 }), glow, { into: g, z: thick - .02, shade: false }); this.put(blade([[y + R * 1.02, w * .48], [.94 * L, w * .1]], { thick: .06, edge: .01 }), glow, { into: g, z: thick - .02, shade: false }); }
      if (kind === 'snow') { const glow = lume(h.lume, h.glow); this.put(blade([[.14 * L, w * .40], [.49 * L, w * .40]], { thick: .06, edge: .01 }), glow, { into: g, z: thick - .02, shade: false }); this.put(blade([[.525 * L, .02], [.66 * L, w * 2.55], [.795 * L, .02]], { thick: .06, edge: .01 }), glow, { into: g, z: thick - .02, shade: false }); }
      if (kind === 'hollow') { this.put(blade([[.12 * L, w * .12], [.58 * L, w * .58]], { thick: .04, edge: .01 }), painted('#08090b'), { into: g, z: thick - .02, shade: false }); this.put(blade([[.64 * L, w * .70], [.75 * L, w * .72], [.95 * L, w * .1]], { thick: .06, edge: .01 }), lume(h.lume, h.glow), { into: g, z: thick - .02, shade: false }); }
      if (kind === 'lolly') { this.put(loft(circle(D * .042), [[0, 0], [0, thick], [.06, thick + .05]], { top: true, seg: 28 }), skin, { into: g, y: -.3 * L }); this.put(loft(circle(D * .030), [[0, thick], [.04, thick + .09]], { top: true, seg: 28 }), lume(h.lume || '#eceadf', h.glow), { into: g, y: -.3 * L }); }
      this.put(loft(circle(name === 'second' ? D * .036 : Math.max(D * .046, w * .9)), [[0, 0], [0, thick], [.08, thick + .06]], { top: true, seg: 32 }), skin, { into: g }); this.pointers[name] = g; this.body.add(g);
    };
    if (h.gmt) make('gmt', h.gmt, h.gmtTone || h.tone, .28, .14); make('hour', h.hour, h.tone, .52, .22); make('minute', h.minute, h.tone, .92, .20); if (h.second) make('second', h.second, h.secTone || h.tone, 1.3, .12);
    this.put(loft(circle(D * .022), [[0, 1.3], [0, 1.6], [.06, 1.68]], { top: true, seg: 24 }), shine(h.tone), { z: z.dial });
  }
  glass() {
    const { m, z } = this, r = m.dial + .22, a = z.top - .4, kind = m.glass; if (m.lens) { const [x, y] = m.lens; this.lens = this.put(loft(plate(5.4, 4.4, 1.2, 8), [[0, 0], [.12, .3], [.7, .62], [1.5, .78], [2.1, .82]], { points: true, round: true, top: true }), crystal(.62), { x: x * m.dial, y: y * m.dial, z: z.top + (kind ? 1.1 : .28), shade: false, take: false }); this.lens.renderOrder = 6; }
    if (this.pane) { this.cover = this.put(loft(this.pane, [[-.1, a], [-.05, z.top + .02], [.5, z.top + .3], [2, z.top + .42]], { round: true, top: true, seg: 240 }), crystal(.5), { shade: false, take: false }); this.cover.renderOrder = 5; return; }
    const steps = kind === 'box' ? [[0, a], [.08, z.top + .9], [.5, z.top + 1.35], [2.4, z.top + 1.55], [m.dial * .6, z.top + 1.72]] : kind === 'dome' ? [[0, a], [.5, z.top + .3], [r * .22, z.top + .95], [r * .5, z.top + 1.4], [r * .85, z.top + 1.6]] : [[0, a], [0, z.top + .1], [.3, z.top + .3]];
    this.cover = this.put(loft(circle(r), steps, { round: !!kind && kind !== 'flat', top: true }), crystal(kind === 'box' || kind === 'dome' ? .22 : .30), { shade: false, take: false }); this.cover.renderOrder = 5;
  }

  display() {
    const { m, z, edge, pane } = this, unit = Math.max(pane(0), pane(Math.PI / 2)), bright = shine(m.tone), face = metal(m.tone, { u: 3, v: 3 }), top = z.top, H = edge(0) * 2, W = edge(Math.PI / 2) * 2;
    if (m.soft) { this.put(loft(edge, [[0, z.high - .55], [0, z.high + .2], [.35, z.high + 1], [1.1, top - .1]], { side: 16, round: true, seg: 240 }), face); this.put(loft(edge, [[1.1, top - .1], [0, top - .05, pane]], { seg: 240 }), bright); }
    else if (m.guard) { this.put(loft(edge, [[0, z.high - .55], [0, top - 1.3], [.7, top - .5]], { side: 16 }), bright); this.put(loft(edge, [[.7, top - .5], [-1.5, top - .1, pane], [-1, top + .5, pane], [-.35, top + .5, pane], [0, top - .3, pane]]), bright); }
    else if (m.plate) { this.put(loft(edge, [[0, z.high - .55], [0, top - 1.2], [.7, top - .5]], { side: 16 }), bright); this.put(loft(edge, [[.7, top - .5], [-.5, top - .3, pane]], { flat: W / 2 }), face); this.put(loft(pane, [[-.5, top - .3], [-.3, top - .1], [0, top - .5]]), bright); }
    else { this.put(loft(edge, [[0, z.high - .55], [.5, z.high + .2]], { side: 16 }), bright); this.put(loft(edge, [[.5, z.high + .2], [-.7, top - .15, pane]], { side: 20 }), face); this.put(loft(pane, [[-.7, top - .15], [-.4, top + .05], [0, top - .4]]), bright); }
    this.lcdMap = new CanvasTexture(paint(m.face, this.px)); this.lcdMap.colorSpace = SRGBColorSpace; this.lcdMap.anisotropy = 8; this.kept.push(this.lcdMap); const lid = m.soft ? loft(pane, [[0, top - .3], [.1, top + .1], [.7, top + .42], [1.8, top + .6]], { top: true, flat: unit, round: true, seg: 240 }) : loft(pane, [[.02, top - .5], [.02, top - .1], [.4, top + .12]], { top: true, flat: unit });
    const lit = new MeshStandardMaterial({ map: this.lcdMap, roughness: .5, metalness: 0, envMapIntensity: .35, emissive: m.lit || (m.soft ? '#ffffff' : '#7fe6ff'), emissiveMap: this.lcdMap, emissiveIntensity: 0 }); lit.userData.night = m.soft ? .95 : .8;
    this.put(lid, lit, { shade: false }); this.cover = this.put(m.soft ? loft(pane, [[0, top - .2], [.1, top + .14], [.7, top + .46], [1.8, top + .64]], { top: true, round: true, seg: 240 }) : loft(pane, [[.4, top + .11], [.42, top + .13]], { top: true }), crystal(.5), { shade: false, take: false }); this.cover.renderOrder = 5;
    if (m.word) { const [a, b] = m.word, g = m.guard, ink = g ? '#7d7f80' : '#17181b', y1 = g ? .845 : .845, map = picture(paint([['text', a, 0, y1, g ? .085 : .088, ink, 'heavy', .10], ['text', b, 0, -y1, g ? .12 : .078, ink, 'heavy', .10]], this.px)); this.kept.push(map); this.put(new PlaneGeometry(H, H), new MeshStandardMaterial({ map, transparent: true, roughness: .4, metalness: g ? .8 : .1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }), { z: g ? top - .28 : top - .33, shade: false }).renderOrder = 2; }
    if (m.studs) for (let i = 0; i < 8; i++) { const t = (Math.floor(i / 2) * 90 + (i % 2 ? 62 : 28)) * TAU / 360, d = (edge(t) + pane(t)) / 2; this.put(loft(circle(1.05), [[0, 0], [.12, .35], [.6, .6]], { top: true, round: true, seg: 28 }), bright, { x: Math.sin(t) * d, y: Math.cos(t) * d, z: top - .45 }); }
  }
  knobs() {
    const { m, z, edge } = this, mid = (z.low + z.high) / 2 + .3, side = (angle, build, high = mid) => { const g = new Group(); g.rotation.z = Math.PI / 2 - angle; const hold = new Group(); hold.position.set(edge(angle), 0, high); hold.rotation.y = Math.PI / 2; g.add(hold); this.body.add(g); build(hold); };
    if (m.crown) side(at(m.crown.at ?? 15), into => { const { d, l, tone = m.tone } = m.crown, n = 34, skin = shine(tone); this.put(loft(circle(d * .32), [[0, -1.2], [0, .6]], { seg: 40 }), skin, { into }); this.put(loft(teeth(circle(d / 2), n, .3), [[.35, .35], [0, .7], [0, l - .35], [.4, l]], { seg: n * 7, bottom: true }), skin, { into }); this.put(loft(circle(d / 2 - .42), [[0, l - .02], [.5, l + .22], [d * .3, l + .34]], { top: true, round: true, seg: 48 }), skin, { into }); });
    if (m.valve) side(at(50), into => { const skin = shine(m.tone); this.put(loft(circle(1.5), [[0, -1.6], [0, .5]], { seg: 32 }), skin, { into }); this.put(loft(teeth(circle(2.3), 18, .28), [[.3, .5], [0, .8], [0, 2.1], [.35, 2.5]], { top: true, bottom: true, seg: 126 }), skin, { into }); });
    if (m.push === 'screw') for (const t of [at(15) - .58, at(15) + .58]) side(t, into => { const skin = shine(m.tone); this.put(loft(circle(1.9), [[0, -1.5], [0, .7]], { seg: 36 }), skin, { into }); this.put(loft(teeth(circle(2.6), 22, .3), [[.3, .6], [0, .9], [0, 1.9], [.3, 2.2]], { bottom: true, top: true, seg: 154 }), skin, { into }); this.put(loft(circle(1.9), [[0, 2.1], [0, 3], [.4, 3.4]], { top: true, seg: 40 }), skin, { into }); });
    else if (m.push) for (const t of [at(15) - .56, at(15) + .56]) side(t, into => { const skin = shine(m.tone), big = m.push === 'mushroom'; this.put(loft(circle(1.15), [[0, -1.5], [0, 1.4]], { seg: 32 }), skin, { into }); this.put(loft(circle(big ? 2.5 : 1.95), [[.5, big ? 1.5 : 1.1], [0, big ? 1.8 : 1.4], [0, big ? 2.5 : 2.6], [.45, big ? 2.9 : 3]], { top: true, bottom: true, seg: 40 }), skin, { into }); });
    if (m.buttons) for (const [s, k] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const y = k * edge(0) * .5, t = Math.atan2(s * edge(Math.PI / 2), y); side(t, into => { this.put(loft(circle(1.9), [[.2, -.8], [.2, .4], [0, .5], [0, 1.1], [.4, 1.4]], { top: true, seg: 36 }), shine(m.guard ? 'gun' : m.tone), { into }); }, mid - .2); }
  }
  lugs() {
    const { m, z, W } = this, kind = m.lugs, T = m.thick; if (!kind) return; const bright = shine(m.tone), skin = m.tone === 'steel' && kind !== 'lyre' ? bright : metal(m.tone, { u: 1, v: 1 });
    if (kind === 'wire' || kind === 'bar') {
      const end = m.high / 2 - 1.1, zb = -T * .16, skin2 = shine(kind === 'bar' ? 'gold' : m.tone), half = m.band / 2 + 1.6, tube = (pts, r) => new TubeGeometry(new CatmullRomCurve3(pts.map(p => new Vector3(...p))), 64, r, 14);
      for (const s of [1, -1]) { this.put(tube([[-half, end * s, zb], [half, end * s, zb]], kind === 'bar' ? 1.35 : .9), skin2); if (kind === 'bar') for (const q of [1, -1]) { this.put(loft(circle(1.7), [[.3, -1.2], [0, -.9], [0, .9], [.3, 1.2]], { top: true, bottom: true, seg: 32 }), skin2, { x: half * q, y: end * s, z: zb }).rotation.y = Math.PI / 2; this.put(tube([[half * .78 * q, end * s, zb], [half * .74 * q, (W - 1) * s, zb - .2]], .8), skin2); }
        else for (const q of [1, -1]) this.put(tube([[half * q, end * s, zb], [(half + 3.4) * q, (end - 1.6) * s, zb - .2], [(W + .1) * q, W * .52 * s, zb - .4], [(W + .5) * q, W * .16 * s, zb - .3], [(W - 1) * q, 0, zb]], .85), skin2); } return;
    }
    const w = m.lugW, x = m.band / 2 + w / 2 + .12, y0 = Math.sqrt(Math.max(1, W * W - x * x)) - 3.6, y1 = m.high / 2, n = 18, block = kind === 'block', drop = T * (block ? .34 : .5), za = z.high - T * .19, P = t => [y0 + (y1 - y0) * t, za - drop * (block ? t ** 2.6 : t ** 2.1)];
    const frames = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, [y, h] = P(t), [y2, h2] = P(t + .01), a = Math.atan2(h2 - h, y2 - y); return { o: [0, y, h], up: [0, -Math.sin(a), Math.cos(a)], t }; });
    for (const sx of [1, -1]) for (const sy of [1, -1]) { const at_ = k => { const t = frames[k].t, h = T * ((block ? .40 : .38) - (block ? .10 : .22) * t) * (t > .93 ? 1 - (t - .93) * 4 : 1), wide = w * (1 - (block ? .06 : .24) * t) * (t > .93 ? 1 - (t - .93) * 3 : 1), bevel = kind === 'lyre' ? .95 : block ? .7 : .5; return bevelled(wide, h, bevel).map(([a, b]) => [(a + (w - wide) * -.5) * sx * sy + x * sx, b]); };
      const line = frames.map(f => ({ o: [0, f.o[1] * sy, f.o[2]], up: [0, f.up[1] * sy, f.up[2]] })), order = sy > 0 ? line : [...line].reverse(); this.put(sweep(order, k => { const s = at_(sy > 0 ? k : n - k); return sx * sy < 0 ? s.reverse() : s; }, { crease: .93 }), skin); }
  }

  /** The back, with the maker around the edge and your own words in the middle. */
  back(text) {
    const { m, z, W } = this, r = W * .8, skin = shine(m.tone); if (!this.lid) { this.put(loft(circle(r), [[.7, z.back], [0, z.back + .55], [0, z.back + 2]], { seg: 120 }), skin); }
    const S = 1024, make = bump => { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), dark = ['black', 'ceramic', 'gun', 'blue'].includes(m.tone), base = { gold: '#dcb45e', rose: '#dc9c7c', pink: '#dcaa94', bronze: '#c98f62' }[m.tone] || (dark ? '#55575d' : '#c6c9cd'); g.fillStyle = bump ? '#fff' : base; g.fillRect(0, 0, S, S); g.translate(S / 2, S / 2);
      const ink = bump ? '#000' : dark ? '#d8dade' : '#33353a'; g.strokeStyle = ink; g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const q of [.74, .965]) { g.lineWidth = 3; g.beginPath(); g.arc(0, 0, S / 2 * q, 0, TAU); g.stroke(); }
      const ring = `${this.title}  ·  TEN PAST TEN  ·  `.toUpperCase(), size = 46; g.font = `600 ${size}px 'Instrument Sans', Arial, sans-serif`; const all = [...ring], wide = all.map(l => g.measureText(l).width), sum = wide.reduce((a, b) => a + b), R = S / 2 * .852, gap = (TAU * R - sum) / all.length, squeeze = gap < 0 ? TAU * R / sum : 1; let run = 0; all.forEach((l, i) => { const step = wide[i] * squeeze + Math.max(0, gap); g.save(); g.rotate((run + step / 2) / R); g.translate(0, -R); g.scale(squeeze, 1); g.fillText(l, 0, 0); g.restore(); run += step; });
      const words = text.trim().split(/\s+/).filter(Boolean); if (words.length) { let best = null; for (let s = 150; s >= 40; s -= 4) { g.font = `500 ${s}px 'Ten Past Ten Dial', Georgia, serif`; const lines = []; for (const w of words) { const l = lines.at(-1), next = l ? l + ' ' + w : w; if (l && g.measureText(next).width < 600) lines[lines.length - 1] = next; else lines.push(w); } const high = lines.length * s * 1.12; if (high < 560 && lines.every((l, i) => { const y = Math.abs((i - (lines.length - 1) / 2) * s * 1.12) + s * .4; return g.measureText(l).width < 2 * Math.sqrt(Math.max(0, 355 ** 2 - y * y)); })) { best = [s, lines]; break; } best = [s, lines]; } g.font = `500 ${best[0]}px 'Ten Past Ten Dial', Georgia, serif`; best[1].forEach((l, i) => g.fillText(l, 0, (i - (best[1].length - 1) / 2) * best[0] * 1.12)); }
      return c; };
    const map = picture(make(false)), bumpMap = picture(make(true), { colour: false }); if (this.lid) { const o = this.lid.material; o.map.dispose(); o.bumpMap.dispose(); o.map = map; o.bumpMap = bumpMap; return; }
    const skin2 = new MeshStandardMaterial({ map, bumpMap, bumpScale: 2.4, roughness: .3, metalness: .85, envMapIntensity: 1 }); this.lid = this.put(new CircleGeometry(r - .7, 90), skin2, { z: z.back - .005 }); this.lid.rotation.set(0, Math.PI, 0);
  }

  /** `long` is half the strap in millimetres, `open` 0 round the wrist and 1 flat on the table. */
  fit(long, open) { this.long = long; this.open = open; this.strap ||= strap(this); this.strap(long, open); }
  /** Hands do not jump: the hour hand moves with the minutes. `stop` leaves a stopwatch hand on its place at the top. */
  time(h, mi, s) {
    const { m } = this; this.now = [h, mi, s]; if (m.digital) { const two = n => String(Math.floor(n)).padStart(2, '0'), key = `${Math.floor(h)}:${two(mi)}`, sec = two(s); if (this.shown === key + sec) return; this.shown = key + sec; this.lcdMap.image = paint(m.face.map(e => e[1] === '@h' ? [e[0], two(h), ...e.slice(2)] : e[1] === '@m' ? [e[0], two(mi), ...e.slice(2)] : e[0] === 'lcd' && e[1] === '10:09' ? ['lcd', key.padStart(5, ' '), ...e.slice(2)] : e[0] === 'lcd' && e[1] === '36' ? ['lcd', sec, ...e.slice(2)] : e), this.px); this.lcdMap.needsUpdate = true; return; }
    const p = this.pointers; p.hour.rotation.z = -at((h % 12 + mi / 60 + s / 3600) * 5); p.minute.rotation.z = -at(mi + s / 60); if (p.second) p.second.rotation.z = -at(m.secAt ?? s); if (p.gmt) p.gmt.rotation.z = -at(m.hands.gmtAt ?? (h % 24) * 2.5); for (const x of this.small) x.rotation.z = -at(s);
  }
  dispose() { for (const t of this.kept) t.dispose(); this.traverse(o => { o.geometry?.dispose(); const l = o.material; if (l) { for (const k of ['map', 'bumpMap', 'roughnessMap']) l[k]?.dispose(); for (const t of l.userData.also || []) t.dispose(); l.dispose(); } }); }
}
