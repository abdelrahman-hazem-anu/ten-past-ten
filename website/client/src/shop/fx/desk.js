// The last picture of every watch: a model on a dark table under one lamp. It stands still, and it only moves when you turn it, open it, ask it for the time or put out the light.
import { DirectionalLight, DoubleSide, Group, LinearFilter, Mesh, NeutralToneMapping, NoToneMapping, OrthographicCamera, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer, WebGLRenderTarget } from 'three';
import { clamp, ease, mix } from '../../core/motion.js';
import { maxLook, room } from './metal.js';
import { Watch } from './watch.js';

const TURN = Math.PI * 2, FAR = 520, SHEET = 170, PIXELS = 384, HIGH = 46;                  // millimetres; HIGH: how far above the table something still throws a shadow
export const POSE = { yaw: -.44, tip: .17 }, VIEWS = [['Front', 0, .06], ['Half turned', POSE.yaw, POSE.tip], ['From the side', -1.5, .1], ['The back', Math.PI - .42, .08]];
/** Half the length of a strap for a wrist (centimetres): the wrist, a little air, less the watch itself. */
export const strapFor = (model, wrist) => clamp((wrist * 10 + 14 - (model.lugs ? model.high * .92 : model.high)) / 2, 44, 92);

const FULL = 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const BLUR = 'varying vec2 v; uniform sampler2D from; uniform vec2 by; void main() { float s = texture2D(from, v).r * .1964; s += (texture2D(from, v + by * 1.41).r + texture2D(from, v - by * 1.41).r) * .2969; s += (texture2D(from, v + by * 3.29).r + texture2D(from, v - by * 3.29).r) * .0945; s += (texture2D(from, v + by * 5.18).r + texture2D(from, v - by * 5.18).r) * .0104; gl_FragColor = vec4(vec3(s), 1.); }';

export class Desk {
  constructor(canvas, { still = false } = {}) {
    const r = this.r = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); r.toneMapping = NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = PCFSoftShadowMap; r.shadowMap.autoUpdate = false; r.setClearColor(0, 0); maxLook.sharp = Math.min(8, r.capabilities.getMaxAnisotropy());
    this.scene = new Scene(); this.scene.environment = room(r); this.cam = new PerspectiveCamera(20, 1, 60, 1200); this.cam.position.z = FAR; this.still = still;
    const sun = this.sun = new DirectionalLight('#ffffff', 1.5); sun.position.set(-90, 170, 140); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -52, right: 52, top: 52, bottom: -52, near: 60, far: 420 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .1; this.scene.add(sun, sun.target);
    this.table = new Group(); this.turn = new Group(); this.table.add(this.turn); this.scene.add(this.table); this.yaw = this.goYaw = POSE.yaw; this.tip = this.goTip = POSE.tip; this.big = this.goBig = 1; this.size = this.goSize = 1; this.open = this.goOpen = 0; this.long = this.goLong = 66; this.night = this.goNight = 0; this.speed = 0; this.floor();
  }
  /** Only what is close above the table makes it dark. A small camera lies on the table and looks up. */
  floor() {
    const make = () => new WebGLRenderTarget(PIXELS, PIXELS, { minFilter: LinearFilter, magFilter: LinearFilter }); this.pics = [make(), make()]; this.near = new ShaderMaterial({ side: DoubleSide, vertexShader: 'varying float h; void main() { vec4 p = vec4(position, 1.);\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\nvec4 at = modelViewMatrix * p; h = -at.z; gl_Position = projectionMatrix * at; }', fragmentShader: `varying float h; void main() { float k = clamp(1. - h / ${HIGH.toFixed(1)}, 0., 1.); gl_FragColor = vec4(vec3(.05 + .95 * k * k * k), 1.); }` });
    this.sheet = new Mesh(new PlaneGeometry(SHEET, SHEET), new ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { pic: { value: this.pics[0].texture }, on: { value: 1 } }, vertexShader: 'varying vec2 v; void main() { v = vec2(uv.x, 1. - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform sampler2D pic; uniform float on; void main() { gl_FragColor = vec4(vec3(0.), texture2D(pic, v).r * .86 * on); }' }));
    this.sheet.rotation.x = -Math.PI / 2; this.sheet.renderOrder = -1; this.up = new OrthographicCamera(-SHEET / 2, SHEET / 2, SHEET / 2, -SHEET / 2, 0, HIGH + 2); this.up.rotation.x = Math.PI / 2; this.ground = new Group(); this.ground.add(this.sheet, this.up); this.table.add(this.ground);
    this.blurM = new ShaderMaterial({ vertexShader: FULL, fragmentShader: BLUR, uniforms: { from: { value: null }, by: { value: new Vector2() } }, depthTest: false, depthWrite: false }); this.blurs = new Scene(); const q = new Mesh(new PlaneGeometry(2, 2), this.blurM); q.frustumCulled = false; this.blurs.add(q); this.eye = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }
  shadow() {
    const { r, scene, blurM, blurs, eye } = this, [a, b] = this.pics, u = blurM.uniforms; this.sheet.visible = false; scene.overrideMaterial = this.near; const env = scene.environment; scene.environment = null; r.toneMapping = NoToneMapping; r.setClearColor(0, 1); r.setRenderTarget(a); r.clear(); r.render(scene, this.up); scene.overrideMaterial = null; scene.environment = env; this.sheet.visible = true;
    for (const k of [2.6, 1.5, .8]) { u.from.value = a.texture; u.by.value.set(k / PIXELS, 0); r.setRenderTarget(b); r.render(blurs, eye); u.from.value = b.texture; u.by.value.set(0, k / PIXELS); r.setRenderTarget(a); r.render(blurs, eye); }
    r.setRenderTarget(null); r.setClearColor(0, 0); r.toneMapping = NeutralToneMapping;
  }
  put(model, { title = '', beat = 1, wrist = 17 } = {}) { if (this.watch) { this.turn.remove(this.watch); this.watch.dispose(); } this.model = model; this.beat = beat; this.watch = new Watch(model, { title, pixels: this.w < 500 ? 768 : 1024 }); this.turn.add(this.watch); this.long = this.goLong = strapFor(model, wrist); this.watch.fit(this.long, this.open < .002 ? 0 : this.open); this.low = -this.watch.foot; this.dirty = true; }

  /** `scale`: how many page pixels one millimetre takes. The photo of the model that stands in for it is made with the same numbers. */
  resize(w, h, ratio, scale = Math.min(w / 88, h / 100)) { this.w = w; this.h = h; this.scale = scale; this.ratio = Math.min(ratio, 2) * (this.lower || 1); this.r.setPixelRatio(this.ratio); this.r.setSize(w, h, false); this.cam.fov = 2 * Math.atan(h / (2 * FAR * scale)) * 360 / TURN; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.dirty = true; }
  grab() { this.held = true; this.speed = 0; }
  drag(dx, dy) { this.goYaw += dx * .0085; this.goTip = clamp(this.goTip + dy * .006, -.5, 1.15); this.speed = dx * .0085; }
  drop() { this.held = false; if (!this.still) this.goYaw += clamp(this.speed * 9, -1.4, 1.4); }
  zoom(k) { this.goBig = clamp(this.goBig * k, .7, 2.6); }
  face(yaw, tip) { this.goYaw = yaw + Math.round((this.goYaw - yaw) / TURN) * TURN; this.goTip = tip; }
  /** Shows the back with the strap laid open, or closes it again. */
  turnOver(on) { this.goOpen = on ? 1 : 0; this.face(on ? Math.PI - .22 : POSE.yaw, on ? .1 : POSE.tip); }
  /** The lamp goes out, and what is painted to glow glows. */
  dark(on) { this.goNight = on ? 1 : 0; }
  engrave(text) { this.watch?.back(text); this.dirty = true; }
  wear(wrist) { this.goLong = strapFor(this.model, wrist); }
  /** The hands run to your own time and stay with it; off puts them back at ten past ten. */
  live(on) { const [h, m, s] = this.watch.now; this.run = { from: h % 12 * 3600 + m * 60 + s, t: 0, on }; }
  clock(dt) {
    if (!this.run) return false; const d = new Date(), goal = this.run.on ? d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000 : 36576; let t = goal;
    if (this.run.t < 1) { this.run.t = this.still || this.model.digital ? 1 : Math.min(1, this.run.t + dt / 1.5); const e = this.run.t < .5 ? 4 * this.run.t ** 3 : 1 - (2 - 2 * this.run.t) ** 3 / 2; let way = (goal % 43200 - this.run.from + 43200) % 43200; t = this.run.from + way * e; this.show(t); if (this.run.t === 1 && !this.run.on) this.run = null; return true; }
    const tick = Math.floor(goal * this.beat); if (tick === this.ticked) return false; this.ticked = tick; t = tick / this.beat; this.show(t); return true;
  }
  show(t) { this.watch.time(Math.floor(t / 3600), Math.floor(t / 60 % 60), t % 60); }
  frame(dt) {
    if (!this.watch || !this.w) return; const goes = this.clock(dt), off = Math.abs(this.goYaw - this.yaw) + Math.abs(this.goTip - this.tip) + Math.abs(this.goBig - this.big) + Math.abs(this.goSize - this.size) + Math.abs(this.goOpen - this.open) + Math.abs(this.goNight - this.night) + Math.abs(this.goLong - this.long) * .1; if (off < 1e-4 && !this.dirty && !goes) return;      // nothing moves: the picture stays as it is
    const k = this.still || off < 1e-3 ? 1e3 : 8, was = [this.open, this.long]; for (const [a, b] of [['yaw', 'goYaw'], ['tip', 'goTip'], ['big', 'goBig'], ['size', 'goSize'], ['open', 'goOpen'], ['long', 'goLong'], ['night', 'goNight']]) this[a] = ease(this[a], this[b], a === 'open' ? k * .7 : a === 'night' ? k * .5 : k, dt);
    const n = this.night; this.scene.environmentIntensity = mix(1, .035, n); this.sun.intensity = mix(1.5, .015, n); this.watch.night(n * n);
    if (was[0] !== this.open || was[1] !== this.long) { this.watch.fit(this.long, this.open < .002 ? 0 : this.open); if (this.open < .3) this.low = -this.watch.foot; }
    const s = this.big * this.size, o = this.open; this.watch.position.set(0, 0, mix(22, 0, o)); this.turn.rotation.y = this.yaw; this.table.rotation.x = this.tip; this.table.scale.setScalar(s); this.ground.position.y = this.low; this.ground.visible = o < .98; this.sheet.material.uniforms.on.value = clamp(1 - o * 2.5); this.watch.cover.visible = Math.cos(this.yaw) > 0;
    this.table.position.y = mix(-(this.low + this.model.high / 2) * .5 * s, 0, o); this.table.updateMatrixWorld(true); this.r.shadowMap.needsUpdate = true; if (this.ground.visible) this.shadow(); this.r.render(this.scene, this.cam); this.dirty = false;
  }
  dispose() { this.gone = true; if (this.watch) { this.turn.remove(this.watch); this.watch.dispose(); } for (const x of [...this.pics, this.near, this.blurM, this.sheet.geometry, this.sheet.material, this.scene.environment, this.sun.shadow]) x?.dispose?.(); this.r.dispose(); this.r.forceContextLoss(); }
}
