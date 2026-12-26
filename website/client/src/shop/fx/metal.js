// What cases, hands and straps are made of, and the photo studio they mirror.
import { AdditiveBlending, BackSide, CanvasTexture, Color, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, SphereGeometry, SRGBColorSpace } from 'three';
import { tile } from './face.js';

/** Colour, roughness, how metallic, and the scratches of a brush if it has them. */
const TONES = {
  steel: ['#dcdfe3', .14, 1], brushed: ['#bfc2c6', .34, 1, 1], titan: ['#a3a09a', .40, 1, 1], gold: ['#f7cc80', .18, 1], rose: ['#f3c5ab', .17, 1], gun: ['#62646b', .22, 1], black: ['#202126', .36, .8], ceramic: ['#2d2e31', .5, .05], blue: ['#1b2647', .36, .7], pink: ['#f0c8b6', .16, 1], bronze: ['#e0a578', .20, 1], pinksteel: ['#eeb0ca', .27, 1],
  white: ['#f2f3ef', .4, 0], blackpaint: ['#0d0d0f', .32, .1], orange: ['#ef5226', .4, 0], red: ['#d92b33', .4, 0], sand: ['#efdcae', .5, 0], bluepaint: ['#2f8fe8', .35, .1], rosepaint: ['#d98d77', .35, .4], pinkglass: ['#eda6c8', .07, 0], dark: ['#0e0f11', .4, .2],
};
export const maxLook = { sharp: 8 };
export function picture(canvas, { colour = true, wrap = false, u = 1, v = 1 } = {}) { const t = new CanvasTexture(canvas); if (colour) t.colorSpace = SRGBColorSpace; t.anisotropy = maxLook.sharp; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; if (wrap) { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(u, v); } return t; }

const tiles = {}; const tileOf = (kind, u, v, colour) => picture(tiles[kind] ||= tile(kind), { colour, wrap: true, u, v });
/** `u` and `v` say how often the scratches repeat across the part. */
export function metal(tone, { u = 1, v = 1, plain = false } = {}) { const [color, roughness, metalness, brush] = TONES[tone] || TONES.steel, m = new MeshStandardMaterial({ color, roughness, metalness, envMapIntensity: 1.05 }); if (brush && !plain) { m.roughnessMap = tileOf('brush', u, v); m.roughness = roughness * 1.95; m.bumpMap = m.roughnessMap; m.bumpScale = .12; } return m; }
/** A polished edge on a brushed case. */
export const shine = tone => { const [color, roughness, metalness] = TONES[tone] || TONES.steel, m = new MeshStandardMaterial({ color, roughness: Math.min(roughness, .16), metalness, envMapIntensity: 1.1 }); if (tone === 'black' || tone === 'ceramic' || tone === 'blue') m.roughness = roughness * .8; return m; };
/** Metal that somebody beat with a small hammer. */
export function beaten(tone, u = 2.6) { const m = shine(tone); m.roughness = .24; m.bumpMap = tileOf('dents', u, u); m.bumpScale = 5; return m; }
/** Cut glass on a ring. */
export const crystals = () => new MeshStandardMaterial({ color: '#ffffff', roughness: .04, metalness: .5, envMapIntensity: 2.3, emissive: '#fff3df', emissiveIntensity: .16, flatShading: true });
/** Leather, nylon, rubber and mesh. */
export function cloth(ink, kind, u, v, { bump = 1.6, rough = .62, metallic = 0, deep = .5 } = {}) { const map = tileOf(kind, u, v, true), high = tileOf(kind, u, v), m = new MeshStandardMaterial({ color: ink, roughness: rough, metalness: metallic, bumpMap: high, bumpScale: bump, envMapIntensity: metallic ? 1 : .55 }); m.onBeforeCompile = s => { s.uniforms.weave = { value: map }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWeave;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvWeave = uv * vec2(${u.toFixed(3)}, ${v.toFixed(3)});`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWeave; uniform sampler2D weave;').replace('#include <color_fragment>', `diffuseColor.rgb *= mix(1., texture2D(weave, vWeave).r * 2., ${deep.toFixed(2)});`); }; m.customProgramCacheKey = () => 'weave' + u.toFixed(3) + v.toFixed(3) + deep; m.userData.also = [map, high]; return m; }

/** A dial. `sun` is how strongly its fine rays catch the light: two bright wedges that walk round as the watch turns. */
export function dial(map, sun = 0, { rough = .45, cut = false } = {}) {
  const m = new MeshStandardMaterial({ map, roughness: rough, metalness: 0, envMapIntensity: .5, alphaTest: cut ? .5 : 0 });
  if (sun) { m.onBeforeCompile = s => { s.uniforms.sun = { value: sun };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRay;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRay = normalMatrix * vec3(position.xy, 0.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vRay; uniform float sun; float wedge(vec3 ray, vec3 eye, vec3 lamp, float k) { float d = dot(ray, normalize(lamp + eye)); return pow(max(0., 1. - d * d), k); }`)
      .replace('#include <opaque_fragment>', `vec3 ray = normalize(vRay), eye = normalize(vViewPosition); float shineOn = wedge(ray, eye, vec3(-.42, .84, .35), 95.) * 1.1 + wedge(ray, eye, vec3(-.42, .84, .35), 16.) * .5 + wedge(ray, eye, vec3(.85, .30, .42), 60.) * .42;
      outgoingLight += (diffuseColor.rgb * 1.5 + vec3(.10)) * shineOn * sun;
      #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'sunray'; }
  return m;
}
/** The glass on top adds its reflections and hides nothing. */
export const crystal = (strength = .75) => new MeshStandardMaterial({ color: '#000000', roughness: .03, metalness: 0, envMapIntensity: strength, transparent: true, blending: AdditiveBlending, depthWrite: false });
/** Paint that glows when the lamp goes out. `night` says how strongly. */
export const lume = (color = '#e9ecd9', glow = '#86ffb4') => { const m = new MeshStandardMaterial({ color, roughness: .55, metalness: 0, envMapIntensity: .7, emissive: glow, emissiveIntensity: 0 }); m.userData.night = .92; return m; };

/** A photo studio in the evening: dark walls, a wide lamp overhead, tall lamps at the sides with black gaps between them, a white sheet behind the camera that fades to dark, and warm light from the wooden floor. */
export function room(renderer) {
  const s = new Scene(), pmrem = new PMREMGenerator(renderer), sky = document.createElement('canvas'); sky.width = 4; sky.height = 256; const g = sky.getContext('2d'), f = g.createLinearGradient(0, 0, 0, 256); f.addColorStop(0, '#c9c6c4'); f.addColorStop(.36, '#746d67'); f.addColorStop(.50, '#292623'); f.addColorStop(.62, '#191715'); f.addColorStop(1, '#6b4c36'); g.fillStyle = f; g.fillRect(0, 0, 4, 256);
  const walls = picture(sky); s.add(new Mesh(new SphereGeometry(40, 32, 24), new MeshBasicMaterial({ map: walls, side: BackSide })));
  const lamp = (w, h, x, y, z, c, k, turn = 0) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); m.rotateZ(turn); s.add(m); };
  const wall = document.createElement('canvas'); wall.width = wall.height = 128; const q = wall.getContext('2d'), v = q.createLinearGradient(30, 0, 92, 128); v.addColorStop(0, '#ffffff'); v.addColorStop(.34, '#f1ece6'); v.addColorStop(.56, '#a39d98'); v.addColorStop(.72, '#4a4745'); v.addColorStop(1, '#1f1d1d'); q.fillStyle = v; q.fillRect(0, 0, 128, 128); const paper = picture(wall), front = new Mesh(new PlaneGeometry(44, 28), new MeshBasicMaterial({ map: paper, side: 2 })); front.position.z = 15.5; front.rotation.y = Math.PI; s.add(front);
  lamp(16, 6, -1, 12, 4, '#ffffff', 6); lamp(3.4, 15, -12, 3, 6, '#ffffff', 6.4); lamp(1.6, 14, 12.5, 2, 5, '#fff1e2', 5.4); lamp(4.6, 12, 9, 3, -10, '#ffd9b0', 3); lamp(4.6, 12, -10, 3, -9, '#e8f1ff', 2.4);
  lamp(9, 2.2, 4, 5.5, 14, '#ffffff', 1.7, -.35); lamp(18, 5, 0, -13, 5, '#ffb978', 1.15); lamp(2, 15, -6.4, 1, 13, '#050506', 1); lamp(1.8, 15, 7.4, 1, 13, '#050506', 1);
  const map = pmrem.fromScene(s, .006).texture; pmrem.dispose(); walls.dispose(); paper.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return map;
}
