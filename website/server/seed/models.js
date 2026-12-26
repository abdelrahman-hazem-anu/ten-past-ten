// How the 3D model of each watch looks: the last picture on its page. Drawn after the photographs, by eye; it is a likeness and not a copy.
// Lengths of cases and rings are millimetres. Everything on a dial is a share of its radius (0 middle, 1 edge), and angles are minutes (15 is three o'clock).
// The names of the paints are explained in client/src/shop/fx/face.js, the shapes in client/src/shop/fx/watch.js.
const H = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], without = (...x) => H.filter(h => !x.includes(h));
const every = (step, from, to, put = m => m) => Object.fromEntries(Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => [from + i * step, String(put(from + i * step))]));
const tachy = { 1.8: '500', 6.6: '400', 9: '350', 12: '300', 15: '240', 18: '200', 20: '180', 22.5: '160', 25.7: '140', 30: '120', 36: '100', 40: '90', 45: '80', 51.4: '70', 60: '60' };
const lume = '#e9ecd9', sand = '#efdcae';

// The three small dials of a moon watch.
const three = (ink, look = {}) => [
  ['sub', -.42, 0, .27, { ink, marks: [12, .14, .018], fine: 60, nums: { 15: '15', 30: '30', 45: '45', 0: '60' }, size: .27, hand: 36, tone: ink, ...look }],
  ['sub', .42, 0, .27, { ink, marks: [10, .2, .018], fine: 30, nums: { 12: '2', 24: '4', 36: '6', 48: '8', 0: '10' }, size: .27, hand: 0, tone: ink, ...look }],
  ['sub', 0, -.42, .27, { ink, marks: [12, .14, .018], fine: 60, nums: { 20: '20', 40: '40', 0: '60' }, size: .27, hand: 0, tone: ink, ...look }],
];

export const models = {
  moonswatch: {
    tone: 'ceramic', dial: 16.6, lugs: 'lyre', lugW: 3.4, crown: { d: 6.4, l: 3 }, push: 'pump', secAt: 0, glass: 'box',
    ring: { kind: 'insert', w: 3.6, tone: 'ceramic', paint: [['fill', '#0f1011'], ['nums', .925, .062, '#d7d9da', tachy, 'sans', 'out', .9], ['dots', .868, .006, '#d7d9da', 60]] },
    face: [['grain', '#101113', .03], ['ring', .80, 1, '#141517'], ['line', .80, .008, '#2a2c2f'], ['ticks', .90, .985, 300, .004, '#a9adb1'], ['ticks', .86, .985, 60, .007, '#d5d8da'], ['bars', .66, .855, .034, '#cfd3d6', without(0)], ['bars', .69, .855, .034, '#cfd3d6', [0]], ['dots', .90, .014, '#cfd3d6', 1], ...three('#d5d8da'), ['text', 'OMEGA', 0, .40, .105, '#d9dcde', 'sans', .06], ['text', 'swatch', 0, .285, .078, '#d9dcde', 'sans'], ['text', 'Speedmaster', -.36, -.36, .068, '#c9ccd0', 'script'], ['text', 'MOONSWATCH', .37, -.36, .046, '#c9ccd0', 'sans', .08]],
    hands: { tone: 'white', hour: ['baton', .56, .055], minute: ['baton', .86, .046], second: ['diamond', .94, .012] }, strap: { kind: 'fabric', ink: '#17181a', print: '#d9dcde', word: 'OMEGA' },
  },
  timex: {
    tone: 'steel', dial: 17.6, lugs: 'horn', lugW: 3.4, crown: { d: 5, l: 2.4 }, ring: { kind: 'smooth', w: 2.2 }, sun: .16,
    face: [['fill', '#070809'], ['ticks', .945, .985, 60, .006, '#c9ccd0'], ['bars', .56, .93, .052, '#d5d8db', [0, 2, 4, 6, 8, 10], .012], ['bars', .56, .93, .012, '#d5d8db', [1, 3, 5, 7, 9, 11]], ['text', 'TIMEX', 0, .36, .10, '#e8eaec', 'bold', .14]],
    hands: { tone: 'steel', hour: ['baton', .54, .036], minute: ['baton', .84, .030], second: ['needle', .90, .010] }, strap: { kind: 'vee', tone: 'steel' },
  },
  seiko5: {
    tone: 'steel', dial: 14.6, lugs: 'horn', lugW: 4.2, crown: { d: 6, l: 3.2, at: 20 }, sun: .5, glass: 'flat',
    ring: { kind: 'insert', w: 5.4, tone: 'steel', teeth: 120, paint: [['fill', '#17326f'], ['arc', .6, 1.02, 0, 20, '#a5162b'], ['dots', .845, .008, '#f1f2f0', 60, 5], ['bars', .80, .92, .026, '#f1f2f0', [1, 3, 5, 7, 9, 11]], ['nums', .862, .125, '#f1f2f0', every(10, 10, 50), 'bold', 'out'], ['tri', 0, .865, .13, '#f4f4f0', true]] },
    face: [['sun', '#0d1d47', .1], ['ticks', .935, .99, 60, .008, '#dfe2e6'], ['ticks', .90, .99, 12, .016, '#dfe2e6'], ['date', .66, 0, .34, .15, 'THU 22', '#f1f1ee', '#17181b'], ['text', 'SEIKO', 0, .36, .115, '#eef0f2', 'serif', .04], ['text', '5', .01, .225, .15, '#eef0f2', 'heavy', 0, .12], ['text', 'Automatic', 0, -.36, .085, '#dfe2e6', 'script']],
    marks: [['tri', [0], .72, .24], ['dot', [1, 2, 4, 5, 7, 8, 10, 11], .755, .155], ['pill', [6, 9], .71, .27, .13]],
    hands: { tone: 'steel', lume, hour: ['pencil', .50, .11], minute: ['arrow', .80, .085], second: ['lolly', .86, .012] }, strap: { kind: 'three', tone: 'steel' },
  },
  expedition: {
    tone: 'black', dial: 18.2, lugs: 'horn', lugW: 3.4, crown: { d: 6, l: 3 }, push: 'mushroom', secAt: 0, ring: { kind: 'smooth', w: 2.8 },
    face: [['grain', '#0d0d0e', .04], ['ticks', .82, .86, 60, .006, '#cfd1d2'], ['bars', .78, .86, .034, lume, H], ['nums', .69, .165, '#f2f3f1', { 0: '60', 5: '5', 15: '15', 25: '25', 35: '35', 40: '40', 45: '45', 55: '55' }, 'sans', 'up', .84], ['nums', .935, .05, '#a9acae', tachy, 'sans', 'out'],
      ['sub', -.35, .20, .235, { ink: '#e9ebeb', edge: '#e9ebeb', marks: [6, .2, .02], fine: 30, nums: { 20: '10', 40: '20', 0: '30' }, size: .3, hand: 0, tone: '#e9ebeb' }], ['sub', .35, .20, .235, { ink: '#e9ebeb', edge: '#e9ebeb', marks: [10, .2, .02], nums: { 12: '2', 24: '4', 36: '6', 48: '8', 0: '0' }, size: .3, hand: 0, tone: '#e9ebeb' }], ['sub', 0, -.38, .235, { ink: '#e9ebeb', edge: '#e9ebeb', marks: [12, .2, .02], nums: { 15: '15', 30: '30', 45: '45', 0: '0' }, size: .28, hand: 36, tone: '#e9ebeb' }],
      ['date', .60, -.30, .13, .11, '4', '#0d0d0e', '#f2f3f1', '#77797b'], ['text', 'EXPEDITION', 0, .50, .062, '#f2f3f1', 'heavy', .02], ['text', 'TIMEX', 0, .565, .046, '#f2f3f1', 'bold', .06], ['curve', 'INDIGLO  WR 100M', .885, 30, .045, '#e9ebeb', 'sans', .01, true]],
    hands: { tone: 'white', lume, hour: ['syringe', .50, .085], minute: ['syringe', .80, .070], second: ['needle', .88, .012], secTone: 'orange' }, strap: { kind: 'mesh', tone: 'black' },
  },
  edifice: {
    tone: 'steel', dial: 16.2, lugs: 'block', lugW: 4.4, crown: { d: 7, l: 3.4 }, push: 'pump', secAt: 24, sun: .12, edge: { sides: [[0, 22.4], [45, 23.4], [90, 23.5], [135, 23.4], [180, 22.4], [225, 23.4], [270, 23.5], [315, 23.4]], p: 26 },
    ring: { kind: 'insert', w: 5.4, tone: 'black', paint: [['fill', '#0c1017'], ['nums', .86, .085, '#c9d2dc', every(5, 5, 60), 'sans', 'out'], ['ticks', .92, .96, 60, .006, '#8f9aa6']] },
    face: [['fill', '#090d14'], ['ring', .90, 1, '#0e131c'], ['ticks', .92, .985, 60, .008, '#c9d2dc'], ['arc', .855, .875, 38, 58, '#2c7fd0'], ['text', 'EDIFICE', .47, .28, .088, '#eef2f6', 'heavy', .02], ['text', 'CASIO', .47, .175, .062, '#eef2f6', 'bold', .04], ['rect', .42, .02, .7, .11, .01, '#151b26'], ['text', 'SOLAR POWERED', .44, .02, .048, '#dfe6ee', 'sans', .04],
      ['sub', 0, .44, .25, { ground: '#0b1018', edge: '#7e8894', ink: '#dfe6ee', marks: [12, .2, .03], nums: { 0: '24', 30: '12' }, size: .32, hand: 37, tone: '#eef2f6' }], ['sub', -.50, 0, .27, { ground: '#0b1018', edge: '#4c5561', ink: '#dfe6ee', marks: [12, .2, .03], nums: { 45: '20' }, size: .32, hand: 0, tone: '#eef2f6' }], ['arc', .33, .40, 12, 42, '#2f86d8', 0, -.46], ['sub', 0, -.46, .29, { ground: '#0b1018', edge: '#2f86d8', ink: '#dfe6ee', marks: [12, .2, .03], nums: { 15: '15', 30: '30', 45: '45' }, size: .3, hand: 0, tone: '#37a0ff' }]],
    marks: [['block', [1, 2, 4, 5, 7, 8, 10, 11], .80, .20, .095], ['block', [0, 3, 6, 9], .84, .15, .11]],
    hands: { tone: 'steel', lume: '#f4f6f8', hour: ['pencil', .52, .085], minute: ['pencil', .82, .07], second: ['needle', .88, .022], secTone: 'bluepaint' }, strap: { kind: 'three', tone: 'steel', bold: true },
  },
  citizen: {
    tone: 'steel', dial: 16.6, lugs: 'horn', lugW: 3.6, crown: { d: 5.6, l: 2.6 }, sun: .34, ring: { kind: 'smooth', w: 2.6 },
    face: [['sun', '#e3e4e2', .05], ['ticks', .955, .985, 60, .006, '#4a4c4e'], ['date', .66, 0, .17, .13, '17', '#f7f7f4', '#1b1c1e', '#a9acb0'], ['text', 'CITIZEN', 0, .40, .098, '#4c4e52', 'heavy', .02], ['text', 'AUTOMATIC', 0, -.40, .056, '#3a3c40', 'sans', .08]],
    marks: [['baton', without(0, 3), .77, .26, .062, 'gun'], ['baton', [-.16, .16], .77, .26, .05, 'gun']],
    hands: { tone: 'gun', hour: ['baton', .54, .055], minute: ['baton', .84, .045], second: ['needle', .88, .012], secTone: 'black' }, strap: { kind: 'leather', ink: '#141415', grain: 'knit', thick: 3.4 },
  },
  presage: {
    tone: 'steel', dial: 16, lugs: 'horn', lugW: 3.4, crown: { d: 6, l: 2.8 }, sun: .34, glass: 'box',
    ring: { kind: 'insert', w: 3.5, tone: 'steel', paint: [['fill', '#0b0b0c'], ['bars', .845, .945, .016, '#eceae2', [1, 3, 5, 7, 9, 11]], ['nums', .892, .092, '#eceae2', every(10, 10, 60), 'sans', 'out']] },
    face: [['sun', '#e6e1d8', .045], ['ring', .62, .97, 'rgba(120,108,92,.13)'], ['ticks', .945, .99, 60, .006, '#4b4640'], ['ticks', .945, .975, 300, .003, '#7a736a'], ['bars', .585, .625, .045, '#8a8378', H, .007], ['date', .62, 0, .17, .15, '15', '#f7f4ee', '#1d1b19', '#c8955c', 'serif'], ['text', 'SEIKO', 0, .355, .125, '#2f2b28', 'serif', .03], ['text', 'PRESAGE', 0, -.32, .072, '#2f2b28', 'serif', .06], ['text', 'AUTOMATIC', 0, -.41, .05, '#2f2b28', 'sans', .05]],
    marks: [['baton', without(0, 3, 6), .80, .22, .085, 'rose'], ['baton', [-.165, .165, 5.835, 6.165], .80, .22, .055, 'rose']],
    hands: { tone: 'rose', hour: ['dauphine', .52, .16], minute: ['dauphine', .84, .12], second: ['needle', .90, .010] }, strap: { kind: 'three', tone: 'steel' },
  },
  khaki: {
    tone: 'brushed', dial: 15.4, lugs: 'horn', lugW: 3.4, crown: { d: 6, l: 3 }, ring: { kind: 'slope', w: 3 },
    face: [['fill', '#eef1f2'], ['rail', .885, .955, '#1b1c1e', .008], ['bars', .885, .955, .045, '#d8c795', H], ['tri', 0, .72, .15, '#d8c795', false, '#1b1c1e'], ['nums', .73, .165, '#dccb97', Object.fromEntries(H.slice(1).map(h => [h * 5, String(h)])), 'bold', 'up', 1, '#1b1c1e'], ['text', 'HAMILTON', 0, .42, .085, '#1b1c1e', 'sans', .04], ['text', '★', 0, .53, .08, '#1b1c1e', 'sans'], ['text', 'Khaki', 0, -.36, .13, '#1b1c1e', 'bold', -.02, 0, .82], ['curve', 'SWISS MADE', .845, 30, .045, '#1b1c1e', 'sans', .01, true]],
    hands: { tone: 'blackpaint', lume: '#ece4c4', hour: ['syringe', .54, .10], minute: ['syringe', .90, .080], second: ['lolly', .86, .014], secTone: 'blackpaint' }, strap: { kind: 'nylon', ink: '#3c4532' },
  },
  bambino: {
    tone: 'steel', dial: 17.6, lugs: 'horn', lugW: 3.6, crown: { d: 6.4, l: 2.8 }, ring: { kind: 'smooth', w: 2.5 }, sun: .06, glass: 'dome', heart: [-.43, 0, .30],
    face: [['fill', '#d3dfcf'], ['ticks', .945, .985, 60, .008, '#33362f'], ['text', 'ORIENT', 0, .46, .115, '#2b2c28', 'bold', .02, 0, .8], ['text', 'Automatic', 0, .36, .072, '#2b2c28', 'script'], ['text', 'Water Resistant', 0, -.44, .068, '#2b2c28', 'script'], ['hole', -.43, 0, .30]],
    marks: [['spear', without(0, 9), .82, .24, .035, 'steel'], ['spear', [-.12, .12], .82, .24, .03, 'steel']],
    hands: { tone: 'steel', hour: ['leaf', .54, .075], minute: ['leaf', .88, .062], second: ['needle', .90, .010] }, strap: { kind: 'leather', ink: '#33201b', grain: 'croc', stitch: '#4a312a' },
  },
  gmt: {
    tone: 'steel', dial: 14.4, lugs: 'horn', lugW: 4.2, crown: { d: 6, l: 3.2, at: 20 }, sun: .5,
    ring: { kind: 'insert', w: 5.6, tone: 'steel', teeth: 120, paint: [['fill', '#0b0d0c'], ['arc', .5, 1.02, 15, 45, '#1d6a34'], ['nums', .862, .125, '#f3f4f1', Object.fromEntries([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22].map(h => [h * 2.5, String(h)])), 'bold', 'out'], ['dots', .862, .016, '#f3f4f1', 24, 2], ['tri', 0, .865, .13, '#f4f4f0', true]] },
    face: [['sun', '#0d3426', .1], ['ring', .90, 1, '#0a2119'], ['nums', .95, .062, '#cfd6d1', Object.fromEntries([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24].map(h => [h * 2.5, String(h)])), 'sans', 'out'], ['ticks', .855, .885, 60, .007, '#dfe5e1'], ['date', .66, 0, .17, .14, '15', '#f1f1ee', '#17181b'], ['text', 'SEIKO', 0, .345, .115, '#eef0f2', 'serif', .04], ['text', '5', .01, .215, .15, '#eef0f2', 'heavy', 0, .12], ['text', 'Automatic', 0, -.31, .082, '#dfe2e6', 'script'], ['text', 'GMT', 0, -.415, .078, '#d9b04e', 'sans', .04]],
    marks: [['tri', [0], .68, .24], ['dot', [1, 2, 4, 5, 7, 8, 10, 11], .715, .15], ['pill', [6, 9], .67, .26, .125]],
    hands: { tone: 'steel', lume, hour: ['pencil', .48, .11], minute: ['arrow', .76, .085], second: ['lolly', .80, .012], gmt: ['arrow', .72, .035], gmtTone: 'gold', gmtAt: 22.5 }, strap: { kind: 'five', tone: 'steel' },
  },
  titane: {
    tone: 'titan', dial: 14.3, crown: { d: 5.4, l: 2.6 }, sun: .08, edge: { sides: [[90, 18.5], [270, 18.5], [0, 20], [180, 20], [62, 18.7], [118, 18.7], [242, 18.7], [298, 18.7]], p: 34 }, lugs: null,
    ring: { kind: 'claws', w: 1.9, tone: 'gold' },
    face: [['grain', '#44464d', .05], ['ring', .78, 1, '#33343a'], ['nums', .885, .115, '#d9c79a', Object.fromEntries(H.map(h => [h * 5, h ? String(h) : '12'])), 'sans', 'out', .9], ['ticks', .70, .75, 60, .006, '#c9c3b2'], ['line', .56, .008, '#7d7c78'], ['dots', .665, .035, '#e3c072', 12], ['date', .60, 0, .16, .13, '19', '#dcdad4', '#26272b'], ['text', 'OMEGA', 0, .36, .085, '#e3c072', 'sans', .06], ['text', 'TITANE', 0, -.28, .072, '#e3dfd2', 'sans', .08], ['text', 'AUTOMATIC', 0, -.37, .046, '#e3dfd2', 'sans', .05], ['text', 'CHRONOMETER', 0, -.435, .046, '#e3dfd2', 'sans', .05]],
    hands: { tone: 'gold', hour: ['baton', .48, .055], minute: ['baton', .74, .045], second: ['needle', .70, .012], secTone: 'white' }, strap: { kind: 'titane', tone: 'titan', wide: 21 },
  },
  fossil: {
    tone: 'gun', dial: 19.4, lugs: 'horn', lugW: 3.2, crown: { d: 5, l: 2.2 }, sun: .62, ring: { kind: 'smooth', w: 2.4 },
    face: [['sun', '#201f20', .055], ['bars', .80, .93, .022, '#070707', [2, 4, 6, 8, 10]], ['text', 'FOSSIL', 0, .40, .10, '#f1f1f0', 'bold', .02]], marks: [['stone', [0], .82, .09]],
    hands: { tone: 'gun', lume: '#f7f7f5', hour: ['pencil', .46, .062], minute: ['pencil', .70, .055], second: ['needle', .82, .012], secTone: 'black' }, strap: { kind: 'leather', ink: '#7c3a17', grain: 'plain', stitch: '#5b2a12' },
  },
  a168: {
    tone: 'gun', digital: true, edge: { cut: [36.3, 38.6, 22.6, 60] }, pane: [28, 30, 16.9, 70], buttons: 4, lugs: null,
    face: [['fill', '#050506'], ['octagon', 0, 0, 1.70, 1.84, .34, null, '#b9bcc2', .012], ['text', 'CASIO', -.10, .72, .15, '#eef0f2', 'bold', .06], ['text', 'ELECTRO LUMINESCENCE', 0, .575, .068, '#eef0f2', 'sans', .02], ['rect', 0, 0, 1.36, .86, .03, '#1a1b1d'], ['glass', 0, 0, 1.30, .80, '#202224', '#2c2f31'], ['lcd', 'FR', -.50, .24, .17, '#9aa3a2', '#25282a'], ['lcd', '25', .28, .24, .17, '#9aa3a2', '#25282a'], ['lcd', '10:09', -.58, -.14, .30, '#a9b3b1', '#25282a'], ['lcd', '36', .36, -.19, .19, '#a9b3b1', '#25282a'], ['text', 'ILLUMINATOR', 0, -.575, .10, '#eef0f2', 'bold', .06], ['text', 'WATER RESIST', 0, -.72, .085, '#eef0f2', 'sans', .06], ['text', 'LIGHT', -.66, .50, .055, '#eef0f2'], ['text', 'MODE', -.66, -.50, .055, '#eef0f2']],
    strap: { kind: 'pressed', tone: 'gun', wide: 22 },
  },
  swarovski: {
    tone: 'rose', dial: 14.4, lugs: 'wire', lugW: 1.8, crown: { d: 4.4, l: 2.2 }, sun: .22, ring: { kind: 'smooth', w: 3 },
    face: [['fill', '#dedbd9'], ['glitter', .54, 1.02, ['#ffffff', '#fbf8f6', '#b9b5b3', '#eceae8', '#a39f9d', '#ffffff', '#ffffff'], 9000, .019], ['bars', .60, .92, .014, '#c46f49', [1, 2, 4, 5, 7, 8, 10, 11]], ['roman', .76, .31, '#bd6640', [3, 6, 9], .72], ['disc', 0, 0, .535, '#f1eeeb'], ['line', .535, .012, '#dcb7a3'], ['text', 'SWAROVSKI', 0, .27, .080, '#4a4543', 'roman', .06], ['disc', 0, .78, .055, '#d98f6e'], ['curve', 'SWISS MADE', .95, 30, .04, '#6b6461', 'sans', .01, true]],
    hands: { tone: 'rose', hour: ['baton', .44, .045], minute: ['baton', .74, .036], second: ['needle', .60, .010] }, strap: { kind: 'beads', tone: 'rose', wide: 14 },
  },
  speedmaster: {
    tone: 'steel', dial: 16.6, lugs: 'lyre', lugW: 3.4, crown: { d: 6.4, l: 3 }, push: 'pump', secAt: 0, glass: 'box',
    ring: { kind: 'insert', w: 3.6, tone: 'steel', paint: [['fill', '#0a0b0b'], ['nums', .925, .062, '#e3e5e4', tachy, 'sans', 'out', .9], ['dots', .868, .006, '#e3e5e4', 60], ['curve', 'TACHYMÈTRE', .925, 55.6, .05, '#e3e5e4', 'sans', .004]] },
    face: [['grain', '#0d0f0f', .025], ['line', .80, .008, '#2a2e2e'], ['ticks', .90, .985, 300, .004, '#c3c8c7'], ['ticks', .86, .985, 60, .007, '#eef0ef'], ['bars', .66, .855, .034, '#e6eadf', without(0)], ['bars', .69, .855, .034, '#e6eadf', [0]], ...three('#eef0ef', { marks: [12, .2, .02] }), ['text', 'OMEGA', 0, .47, .10, '#f1f3f2', 'sans', .06], ['text', 'Speedmaster', 0, .375, .072, '#f1f3f2', 'script'], ['text', 'PROFESSIONAL', 0, .30, .046, '#f1f3f2', 'sans', .06], ['curve', 'SWISS MADE', .955, 30, .036, '#c3c8c7', 'sans', .01, true]],
    hands: { tone: 'white', hour: ['baton', .56, .055], minute: ['baton', .86, .046], second: ['diamond', .94, .012] }, strap: { kind: 'three', tone: 'steel' },
  },
  nate: {
    tone: 'black', dial: 19.6, lugs: 'block', lugW: 4.8, crown: { d: 8, l: 3.8 }, push: 'mushroom', secAt: 0,
    ring: { kind: 'insert', w: 5, tone: 'black', scallop: 12, paint: [['fill', '#15171d'], ['nums', .90, .062, '#5d626e', every(5, 5, 60), 'sans', 'out'], ['ticks', .85, .87, 60, .005, '#3d414b']] },
    face: [['grain', '#151312', .07], ['ticks', .93, .985, 60, .008, sand], ['nums', .72, .30, sand, { 0: '12', 15: '3', 30: '6', 45: '9' }, 'ownbold'], ['bars', .72, .90, .042, sand, [1, 2, 4, 5, 7, 8, 10, 11]], ['text', 'FOSSIL', .01, .36, .080, sand, 'bold', .06], ['text', '100 METERS', .01, .285, .042, sand, 'sans', .04],
      ['sub', -.44, .02, .235, { ink: sand, marks: [30, .18, .014], nums: { 5: '5', 10: '10', 15: '15', 20: '20', 25: '25' }, size: .22, hand: 0, tone: sand, arrow: true }], ['sub', .44, .02, .235, { ink: sand, marks: [24, .18, .016], nums: { 15: '6', 30: '12', 45: '18' }, size: .22, hand: 25, tone: sand, arrow: true }], ['sub', 0, -.42, .27, { ink: sand, edge: '#5a5043', marks: [60, .14, .010], nums: every(10, 10, 60), size: .2, hand: 36, tone: sand, arrow: true }], ['date', .47, -.47, .12, .085, '21', '#0f0d0c', sand]],
    hands: { tone: 'blackpaint', lume: sand, hour: ['sword', .50, .13], minute: ['sword', .82, .105], second: ['needle', .90, .012], secTone: 'sand' }, strap: { kind: 'three', tone: 'black', bold: true },
  },
  skeleton: {
    tone: 'blue', dial: 17, lugs: 'block', lugW: 5, crown: { d: 7.6, l: 3.6, tone: 'black' }, ring: { kind: 'screws', w: 4.6, tone: 'blue' }, works: true,
    face: [['ring', .82, 1.02, '#10172c'], ['ticks', .93, .985, 60, .008, '#aeb6c9'], ['rect', -.60, 0, .13, .74, .01, '#161c30'], ['text', 'KENNETH COLE', -.60, 0, .066, '#d5dae6', 'sans', .08, -1.5708]],
    marks: [['baton', H, .86, .20, .042, 'steel']], hands: { tone: 'steel', lume: '#f1f3f4', hour: ['frame', .50, .10], minute: ['frame', .82, .085], second: ['needle', .84, .012], secTone: 'rosepaint' }, strap: { kind: 'rubber', ink: '#1d2742', wide: 24 },
  },
  illuminator: {
    tone: 'brushed', digital: true, edge: { cut: [43, 44, 25.4, 34] }, pane: [29, 26, 16.7, 60], buttons: 4, plate: true, lugs: null, word: ['ILLUMINATOR', 'WATER 50M RESIST'], studs: 8,
    face: [['fill', '#14181f'], ['octagon', 0, 0, 1.74, 1.54, .30, null, '#c9ced6', .012], ['text', 'CASIO', 0, .62, .135, '#eef0f2', 'heavy', .04], ['text', 'ALARM CHRONOGRAPH', 0, .485, .070, '#eef0f2', 'sans', .05], ['rect', 0, -.02, 1.30, .84, .05, '#0b0d11'], ['glass', 0, -.02, 1.22, .76, '#c3cfd6', '#aebcc4'], ['lcd', 'FR', -.18, .19, .17, '#1b2027', 'rgba(20,26,32,.06)'], ['lcd', '25', .30, .19, .17, '#1b2027', 'rgba(20,26,32,.06)'], ['lcd', '10:09', -.54, -.17, .29, '#1b2027', 'rgba(20,26,32,.06)'], ['lcd', '36', .355, -.225, .175, '#1b2027', 'rgba(20,26,32,.06)'], ['rect', 0, -.60, .22, .15, .05, null, '#eef0f2', .014], ['text', 'WR', 0, -.60, .10, '#eef0f2', 'heavy'], ['text', 'MODE', -.34, -.60, .058, '#eef0f2'], ['text', 'LIGHT', .34, -.60, .058, '#eef0f2']],
    strap: { kind: 'three', tone: 'brushed', wide: 20 },
  },
  gshock: {
    tone: 'steel', digital: true, edge: { cut: [43.2, 44, 26.2, 24] }, pane: [28.6, 29.6, 18.4, 22], buttons: 4, lugs: null, guard: true, word: ['PROTECTION', 'G-SHOCK'],
    face: [['fill', '#060607'], ['text', 'CASIO', 0, -.62, .15, '#e9ebec', 'bold', .06], ['glass', 0, .06, 1.24, .88, '#101113', '#151618'], ['lcd', 'FR', -.52, .30, .20, '#aeb6b2', '#191b1c'], ['octagon', .30, .30, .62, .30, .04, null, '#8f9793', .012], ['lcd', '12-25', .06, .30, .14, '#aeb6b2', '#191b1c'], ['lcd', '10:09', -.56, -.12, .30, '#c3cbc7', '#191b1c'], ['lcd', '36', .37, -.18, .175, '#c3cbc7', '#191b1c'], ['text', '● ADJUST', -.80, .34, .055, '#e9ebec', 'sans', .02, -1.2], ['text', '● MODE', -.80, -.42, .055, '#e9ebec', 'sans', .02, -1.9], ['text', 'START/STOP ●', .82, .30, .055, '#e9ebec', 'sans', .02, 1.35], ['text', 'LIGHT ●', .82, -.40, .055, '#e9ebec', 'sans', .02, 1.75]],
    strap: { kind: 'resin', ink: '#141516', wide: 26 },
  },
  dalas: {
    tone: 'pink', dial: 13.8, lugs: 'bar', lugW: 2, crown: { d: 4, l: 2, tone: 'gold' }, sun: .55, ring: { kind: 'facet', w: 4.2, tone: 'pinkglass' },
    face: [['sun', '#e48fb6', .08], ['glitter', .55, 1.02, ['#ffffff', '#c9b9e6', '#9fb0d8', '#f3d3e6', '#8d86b8', '#e9e4f6'], 7600, .020], ['bars', .62, .93, .016, '#a9652f', [1, 2, 4, 5, 7, 8, 10, 11]], ['roman', .775, .31, '#9b5a28', [0, 3, 6, 9], .72], ['line', .545, .012, '#d9a27c'], ['text', 'Dalas', 0, .27, .16, '#5e2a48', 'script'], ['text', 'QUARTZ', 0, -.30, .062, '#5e2a48', 'sans', .06]],
    hands: { tone: 'rose', hour: ['leaf', .44, .06], minute: ['leaf', .78, .05], second: ['needle', .70, .010] }, strap: { kind: 'mesh', tone: 'pinksteel', wide: 16 },
  },
  marlin: {
    tone: 'gold', dial: 14.8, lugs: 'horn', lugW: 2.4, crown: { d: 5, l: 2.2 }, sun: .8, ring: { kind: 'smooth', w: 1.9 }, glass: 'dome',
    face: [['sun', '#c3c1ba', .07], ['ticks', .93, .975, 60, .006, '#7a6330'], ['text', 'TIMEX', 0, .42, .080, '#3c3423', 'sans', .14]], marks: [['number', [0, 2, 4, 6, 8, 10], .78, .22, 0, 'gold'], ['baton', [1, 3, 5, 7, 9, 11], .80, .22, .022, 'gold']],
    hands: { tone: 'gold', hour: ['baton', .50, .050], minute: ['baton', .84, .040], second: ['needle', .90, .010] }, strap: { kind: 'leather', ink: '#7a2a17', grain: 'croc', stitch: '#8f3a22' },
  },
  favre: {
    tone: 'steel', dial: 14.4, lugs: null, crown: { d: 5.6, l: 2.8 }, push: 'pump', secAt: 0, edge: { sides: [[90, 19.6], [270, 19.6], [0, 21.4], [180, 21.4], [35, 20.4], [145, 20.4], [215, 20.4], [325, 20.4]], p: 20 },
    ring: { kind: 'insert', w: 4.8, tone: 'steel', teeth: 90, paint: [['fill', '#d9501a'], ['nums', .912, .092, '#17110d', every(5, 5, 55), 'bold', 'out'], ['ticks', .82, .86, 60, .008, '#17110d'], ['ticks', .82, .88, 12, .016, '#17110d'], ['tri', 0, .90, .075, '#17110d', true]] },
    face: [['fill', '#0c0c0e'], ['ring', .885, 1.02, '#efe9da'], ['ticks', .90, .985, 60, .009, '#17181a'], ['ticks', .90, .95, 300, .004, '#5b5a58'], ['text', 'FAVRE-LEUBA', 0, .46, .080, '#efe9da', 'sans', .02],
      ['sub', -.43, 0, .275, { ground: '#ece6d6', ink: '#1a1a1c', marks: [12, .16, .022], fine: 60, nums: { 20: '20', 40: '40', 0: '60' }, size: .26, hand: 36, tone: '#1a1a1c' }], ['sub', .43, 0, .275, { ground: '#ece6d6', ink: '#1a1a1c', marks: [30, .12, .016], nums: { 20: '10', 40: '20', 0: '30' }, size: .26, hand: 0, tone: '#d9501a' }], ['sub', 0, -.43, .275, { ground: '#ece6d6', ink: '#1a1a1c', marks: [12, .16, .022], fine: 60, nums: { 15: '3', 30: '6', 45: '9', 0: '12' }, size: .26, hand: 0, tone: '#d9501a' }]],
    marks: [['block', [1, 2, 4, 5, 7, 8, 10, 11], .81, .10, .12], ['block', [0], .81, .12, .13]],
    hands: { tone: 'steel', lume: '#efe9da', hour: ['pencil', .44, .10], minute: ['pencil', .78, .085], second: ['needle', .88, .018], secTone: 'orange' }, strap: { kind: 'leather', ink: '#101318', grain: 'plain', stitch: '#e0641f', wide: 22, thick: 4 },
  },
  prospex: {
    tone: 'brushed', dial: 14.4, lugs: 'horn', lugW: 4, crown: { d: 6.8, l: 3.4 }, sun: .4,
    ring: { kind: 'insert', w: 5, tone: 'steel', teeth: 120, paint: [['fill', '#201f1e'], ['dots', .85, .010, '#b9b5ae', 60, 5], ['bars', .79, .92, .026, '#d9d5cc', [1, 3, 5, 7, 9, 11]], ['nums', .856, .135, '#d9d5cc', every(10, 10, 50), 'sans', 'out'], ['tri', 0, .865, .13, '#e6e3da', true], ['disc', 0, .885, .022, '#8f8a7d']] },
    face: [['sun', '#393634', .09], ['ticks', .955, .99, 60, .009, '#cfccc5'], ['date', .76, 0, .13, .12, '4', '#f1f1ee', '#17181b', '#8d8a85'], ['text', 'SEIKO', 0, .34, .11, '#eceae4', 'serif', .03], ['text', 'AUTOMATIC', 0, -.385, .056, '#dcd9d2', 'sans', .04], ['text', 'DIVER’S 200m', 0, -.465, .056, '#dcd9d2', 'bold', .01], ['text', '✕', 0, -.27, .15, '#dcd9d2', 'heavy']],
    marks: [['block', without(0, 3), .76, .21, .12], ['block', [-.15, .15], .77, .22, .095]],
    hands: { tone: 'steel', lume, hour: ['pencil', .50, .12], minute: ['sword', .82, .105], second: ['lolly', .84, .012] }, strap: { kind: 'three', tone: 'brushed' },
  },
  prx: {
    tone: 'brushed', dial: 16.2, lugs: null, crown: { d: 5.2, l: 2.4 }, sun: .32, edge: { sides: [[90, 20], [270, 20], [0, 22], [180, 22], [72, 20.6], [108, 20.6], [252, 20.6], [288, 20.6]], p: 60 },
    ring: { kind: 'smooth', w: 2.2, tone: 'steel', high: 1.1 },
    face: [['waffle', '#24557c', '#0c2138'], ['ring', .93, 1.02, '#0d2136'], ['ticks', .945, .985, 60, .007, '#cfd6dc'], ['date', .66, 0, .17, .14, '15', '#f1f3f4', '#17181b', '#b9bec4'], ['text', 'TISSOT', 0, .43, .115, '#f1f4f6', 'serif', .02], ['text', '1853', 0, .325, .066, '#f1f4f6', 'serif', .04], ['text', 'PRX', 0, -.34, .095, '#f1f4f6', 'bold', .08], ['text', 'POWERMATIC 80', 0, -.435, .050, '#f1f4f6', 'sans', .06], ['curve', 'SWISS MADE', .885, 30, .045, '#cfd6dc', 'sans', .01, true]],
    marks: [['baton', without(0, 3), .80, .23, .030, 'steel'], ['baton', [-.13, .13], .80, .23, .030, 'steel']],
    hands: { tone: 'steel', lume: '#e8edee', hour: ['pencil', .52, .062], minute: ['pencil', .82, .052], second: ['needle', .88, .010] }, strap: { kind: 'prx', tone: 'brushed', wide: 27, narrow: .66 },
  },
  daydate: {
    tone: 'gold', dial: 14.5, lugs: 'horn', lugW: 3.2, crown: { d: 5.6, l: 2.8 }, sun: .62, lens: [.64, 0], ring: { kind: 'flute', w: 3.2, n: 60 },
    face: [['sun', '#c39a48', .08], ['line', .90, .006, '#5f4617'], ['ticks', .90, .955, 60, .006, '#5f4617'], ['arc', .61, .80, -9.6, 9.6, '#4b3813'], ['arc', .62, .79, -9.4, 9.4, '#d6b366'], ['curve', 'FRIDAY', .705, 0, .118, '#2c210b', 'sans', .035], ['date', .64, 0, .22, .18, '25', '#dcc07a', '#2d220c', '#f1d68e'],
      ['crown', 0, .485, .085, '#fff0c0'], ['text', 'ROLEX', 0, .365, .075, '#3a2b0d', 'serif', .03], ['text', 'OYSTER PERPETUAL', 0, .298, .042, '#3a2b0d', 'sans', .02], ['text', 'DAY-DATE', 0, .243, .048, '#3a2b0d', 'sans', .04], ['text', 'SUPERLATIVE CHRONOMETER', 0, -.36, .037, '#3a2b0d', 'sans', .02], ['text', 'OFFICIALLY CERTIFIED', 0, -.415, .037, '#3a2b0d', 'sans', .02]],
    marks: [['baton', without(0, 3), .75, .22, .046, 'gold']], hands: { tone: 'gold', hour: ['baton', .50, .062], minute: ['baton', .80, .050], second: ['needle', .84, .012] }, strap: { kind: 'president', tone: 'gold' },
  },
  datejust: {
    tone: 'steel', dial: 14.5, lugs: 'horn', lugW: 3.2, crown: { d: 5.6, l: 2.8, tone: 'gold' }, sun: .40, lens: [.65, 0], ring: { kind: 'flute', w: 3.2, n: 60, tone: 'gold' },
    face: [['sun', '#ded5c4', .05], ['ticks', .95, .985, 60, .006, '#6f675b'], ['date', .65, 0, .22, .18, '25', '#f7f4ec', '#17150f', '#e7cf95'], ['crown', 0, .56, .085, '#b8924a'], ['text', 'ROLEX', 0, .43, .078, '#26231d', 'serif', .03], ['text', 'OYSTER PERPETUAL', 0, .355, .043, '#26231d', 'sans', .02], ['text', 'DATEJUST', 0, .295, .050, '#26231d', 'sans', .04], ['text', 'SUPERLATIVE CHRONOMETER', 0, -.40, .036, '#26231d', 'sans', .02], ['text', 'OFFICIALLY CERTIFIED', 0, -.455, .036, '#26231d', 'sans', .02]],
    marks: [['baton', without(0, 3), .80, .22, .048, 'gold'], ['baton', [-.13, .13], .80, .22, .042, 'gold']], hands: { tone: 'gold', hour: ['baton', .52, .060], minute: ['baton', .84, .050], second: ['needle', .88, .012] }, strap: { kind: 'three', tone: 'brushed', mid: 'gold' },
  },
  submariner: {
    tone: 'brushed', dial: 14.9, lugs: 'horn', lugW: 4, crown: { d: 6.8, l: 3 }, lens: [.66, 0],
    ring: { kind: 'insert', w: 5, tone: 'steel', teeth: 120, paint: [['fill', '#0b0c0e'], ['ticks', .82, .91, 60, .012, '#dfe3e6', 5, 0, 0, 1, 14], ['bars', .80, .93, .028, '#dfe3e6', [1, 3, 5, 7, 9, 11]], ['nums', .862, .128, '#dfe3e6', every(10, 10, 50), 'sans', 'out'], ['tri', 0, .875, .13, '#eef0ee', true]] },
    face: [['fill', '#070808'], ['ticks', .94, .985, 60, .008, '#e6e9e8'], ['date', .66, 0, .22, .18, '25', '#f3f3ef', '#15171a', '#cfd3d8'], ['crown', 0, .545, .08, '#e9ecee'], ['text', 'ROLEX', 0, .43, .078, '#eef0f1', 'serif', .03], ['text', 'OYSTER PERPETUAL DATE', 0, .358, .042, '#eef0f1', 'sans', .02], ['text', 'SUBMARINER', 0, -.29, .054, '#eef0f1', 'sans', .04], ['text', '1000 ft = 300 m', 0, -.355, .044, '#eef0f1', 'sans', .01], ['text', 'SUPERLATIVE CHRONOMETER', 0, -.42, .034, '#eef0f1', 'sans', .02], ['text', 'OFFICIALLY CERTIFIED', 0, -.47, .034, '#eef0f1', 'sans', .02]],
    marks: [['tri', [0], .74, .23], ['dot', [1, 2, 4, 5, 7, 8, 10, 11], .775, .14], ['pill', [6, 9], .75, .24, .10]], hands: { tone: 'steel', lume, hour: ['mercedes', .52, .070], minute: ['pencil', .84, .075], second: ['lolly', .86, .012] }, strap: { kind: 'three', tone: 'brushed' },
  },
  daytona: {
    tone: 'gold', dial: 15, lugs: 'horn', lugW: 3.6, crown: { d: 6, l: 2.8 }, push: 'screw', secAt: 0, sun: .5,
    ring: { kind: 'insert', w: 4.5, tone: 'gold', metal: true, paint: [['fill', '#eec67c'], ['nums', .885, .074, '#241a08', { 9: '400', 12: '300', 15: '240', 18: '200', 20: '180', 22.5: '160', 25.7: '140', 30: '120', 36: '100', 40: '90', 45: '80', 51.4: '70', 60: '60' }, 'sans', 'out', .9], ['curve', 'UNITS PER HOUR', .885, 4.6, .05, '#241a08', 'sans', .004], ['tri', 12, .815, .028, '#241a08', true], ['tri', 15, .815, .028, '#241a08', true], ['tri', 18, .815, .028, '#241a08', true]] },
    face: [['sun', '#0b4a33', .09], ['ring', .925, 1, '#0a3a29'], ['ticks', .935, .985, 300, .003, '#bcd0c6'], ['ticks', .935, .985, 60, .007, '#eef4ef'], ['crown', 0, .70, .075, '#f0cd84'], ['text', 'ROLEX', 0, .60, .068, '#f2f5f1', 'serif', .03], ['text', 'OYSTER PERPETUAL', 0, .54, .036, '#f2f5f1', 'sans', .02], ['text', 'SUPERLATIVE CHRONOMETER', 0, .495, .032, '#f2f5f1', 'sans', .02], ['text', 'OFFICIALLY CERTIFIED', 0, .452, .032, '#f2f5f1', 'sans', .02], ['text', 'COSMOGRAPH', 0, .408, .036, '#f2f5f1', 'sans', .02],
      ['sub', -.43, .03, .26, { ground: '#d8d6c8', edge: '#e6c57c', ink: '#1c2a22', marks: [12, .16, .018], fine: 60, nums: { 20: '20', 40: '40', 0: '60' }, size: .26, hand: 36, tone: '#caa04e' }], ['sub', .43, .03, .26, { ground: '#d8d6c8', edge: '#e6c57c', ink: '#1c2a22', marks: [30, .12, .014], nums: { 20: '10', 40: '20', 0: '30' }, size: .26, hand: 0, tone: '#caa04e' }], ['sub', 0, -.43, .26, { ground: '#d8d6c8', edge: '#e6c57c', ink: '#1c2a22', marks: [12, .18, .018], nums: { 15: '3', 30: '6', 45: '9', 0: '12' }, size: .26, hand: 0, tone: '#caa04e' }]],
    marks: [['block', [1, 2, 4, 5, 7, 8, 10, 11], .835, .15, .062, 'gold'], ['block', [0], .85, .12, .07, 'gold'], ['block', [3, 6, 9], .88, .06, .06, 'gold']], hands: { tone: 'gold', lume: '#f1f3ea', hour: ['pencil', .50, .075], minute: ['pencil', .82, .062], second: ['needle', .90, .012] }, strap: { kind: 'three', tone: 'gold' },
  },
  pelagos: {
    tone: 'titan', dial: 14.8, lugs: 'block', lugW: 4.6, crown: { d: 7, l: 3.2 },
    ring: { kind: 'insert', w: 5.6, tone: 'titan', teeth: 120, paint: [['fill', '#17486b'], ['bars', .80, .93, .040, '#e9edef', [1, 3, 5, 7, 9, 11]], ...[1, 11, 21, 31, 41, 51].map(m => ['ticks', .81, .92, 60, .016, '#e9edef', 5, 0, 0, m + 1, m + 7]), ['nums', .862, .135, '#eef1f2', { 10: '50', 20: '40', 30: '30', 40: '20', 50: '10' }, 'sans', 'out'], ['tri', 0, .87, .15, '#eef1f2', true], ['disc', 0, .885, .02, '#17486b']] },
    face: [['grain', '#10314c', .05], ['fade', 'rgba(38,96,138,.45)', 'rgba(4,16,28,.35)', 0, 1], ['ticks', .925, .985, 60, .009, '#dfe6ea'], ['shield', 0, .505, .07, '#e8edf0'], ['text', 'TUDOR', 0, .385, .10, '#eef2f4', 'sans', .02], ['text', 'GENEVE', 0, .30, .050, '#eef2f4', 'sans', .06], ['text', 'PELAGOS FXD', 0, -.27, .050, '#eef2f4', 'sans', .02], ['text', 'CHRONOMETER', 0, -.335, .042, '#eef2f4', 'sans', .02], ['text', 'OFFICIALLY CERTIFIED', 0, -.39, .042, '#eef2f4', 'sans', .02], ['text', '200 m  660 ft', 0, -.45, .042, '#eef2f4', 'sans', .02]],
    marks: [['tri', [0], .74, .25, 0, 'white'], ['block', [1, 2, 4, 5, 7, 8, 10, 11], .77, .15, .15, 'white'], ['block', [3, 6, 9], .75, .23, .125, 'white']], hands: { tone: 'white', lume: '#f6f7f1', hour: ['snow', .52, .056], minute: ['pencil', .84, .078], second: ['lolly', .86, .014] }, strap: { kind: 'fabric', ink: '#15233a', stripe: '#dfe3e4' },
  },
  blackbay: {
    tone: 'brushed', dial: 14.6, lugs: 'horn', lugW: 3.8, crown: { d: 7, l: 3 }, glass: 'dome',
    ring: { kind: 'insert', w: 4.7, tone: 'steel', teeth: 120, paint: [['fill', '#0c0b0a'], ['ticks', .82, .91, 60, .010, '#cfae72', 5, 0, 0, 1, 14], ['bars', .80, .93, .024, '#cfae72', [1, 3, 5, 7, 9, 11]], ['nums', .862, .125, '#cfae72', every(10, 10, 50), 'sans', 'out'], ['tri', 0, .87, .16, '#b7242a', true], ['disc', 0, .885, .024, '#efe6cd']] },
    face: [['fill', '#0d0b0a'], ['ticks', .94, .985, 60, .007, '#cfae72'], ['shield', 0, .53, .07, '#d9bb84'], ['text', 'TUDOR', 0, .41, .09, '#d9bb84', 'sans', .02], ['text', 'GENEVE', 0, .335, .046, '#d9bb84', 'sans', .06], ['text', '200m : 660ft', 0, -.34, .048, '#d9bb84', 'sans', .01], ['text', 'CHRONOMETER', 0, -.405, .040, '#d9bb84', 'sans', .02], ['text', 'OFFICIALLY CERTIFIED', 0, -.46, .040, '#d9bb84', 'sans', .02]],
    marks: [['tri', [0], .74, .23, 0, 'gold'], ['dot', [1, 2, 4, 5, 7, 8, 10, 11], .775, .14, 0, 'gold'], ['pill', [3, 6, 9], .75, .23, .10, 'gold']], hands: { tone: 'gold', lume: '#f0e8d2', hour: ['snow', .50, .056], minute: ['pencil', .84, .070], second: ['lolly', .86, .012] }, strap: { kind: 'three', tone: 'brushed' },
  },
  seamaster: {
    tone: 'steel', dial: 14.8, lugs: 'lyre', lugW: 3.6, crown: { d: 6.4, l: 3.2 }, valve: true, glass: 'dome',
    ring: { kind: 'insert', w: 5.3, tone: 'steel', scallop: 12, paint: [['fill', '#0f1013'], ['dots', .862, .009, '#cfd3d7', 60, 5], ['bars', .82, .90, .020, '#cfd3d7', [1, 3, 5, 7, 9, 11]], ['nums', .862, .128, '#cfd3d7', every(10, 10, 50), 'sans', 'out'], ['tri', 0, .87, .13, '#e6e8ea', true]] },
    face: [['fill', '#090a0c'], ['ticks', .94, .985, 60, .007, '#dfe3e6'], ['date', .64, 0, .17, .14, '25', '#0f1013', '#f1f3f4', '#b9bec4'], ['text', 'Ω', 0, .56, .13, '#eef0f2', 'serif'], ['text', 'OMEGA', 0, .445, .088, '#eef0f2', 'sans', .06], ['text', 'Seamaster', 0, .355, .088, '#e0383e', 'script'], ['text', 'PROFESSIONAL', 0, .28, .042, '#eef0f2', 'sans', .04], ['text', 'CO-AXIAL', 0, -.34, .042, '#eef0f2', 'sans', .04], ['text', 'CHRONOMETER', 0, -.40, .042, '#eef0f2', 'sans', .04], ['text', '300m/1000ft', 0, -.46, .042, '#eef0f2', 'sans', .02]],
    marks: [['pill', [-.13, .13], .745, .22, .075], ['dot', [1, 2, 4, 5, 7, 8, 10, 11], .775, .135], ['pill', [6, 9], .75, .22, .095]], hands: { tone: 'steel', lume: '#eef2ee', hour: ['hollow', .52, .12], minute: ['hollow', .84, .11], second: ['lolly', .86, .012] }, strap: { kind: 'leather', ink: '#141517', grain: 'nylon', stitch: '#d8dbde', thick: 4 },
  },
  nereide: {
    tone: 'brushed', dial: 15.6, lugs: 'horn', lugW: 4.2, crown: { d: 7, l: 3.2 }, sun: .34,
    ring: { kind: 'insert', w: 5, tone: 'steel', teeth: 120, paint: [['fill', '#121212'], ['bars', .79, .94, .020, '#ece9e1', [1, 2, 4, 5, 7, 8, 10, 11]], ['nums', .862, .145, '#ece9e1', { 15: '15', 30: '30', 45: '45' }, 'sans', 'out'], ['tri', 0, .87, .15, '#ece9e1', true]] },
    face: [['leaf', '#c48c2c'], ['ticks', .94, .985, 60, .008, '#33240c'], ['date', .67, 0, .17, .14, '25', '#f2efe6', '#1b1710', '#b9a06a'], ['text', '✣', 0, .52, .11, '#2a1e0a', 'sans'], ['text', 'VENEZIANICO', 0, .395, .070, '#2a1e0a', 'bold', .05], ['text', 'NEREIDE', 0, -.36, .072, '#2a1e0a', 'bold', .04], ['text', 'AUREO', 0, -.435, .046, '#2a1e0a', 'sans', .06]],
    marks: [['block', without(0, 3), .795, .21, .078], ['block', [-.14, .14], .795, .21, .066]], hands: { tone: 'steel', lume: '#f4f5ef', hour: ['pencil', .50, .098], minute: ['pencil', .82, .082], second: ['lolly', .84, .012] }, strap: { kind: 'five', tone: 'brushed' },
  },
  roadster: {
    tone: 'steel', dial: 16.6, crown: { d: 7, l: 3 }, push: 'pump', lugs: null, edge: { sides: [[0, 21.2], [180, 21.2], [66, 20.2], [114, 20.2], [246, 20.2], [294, 20.2], [90, 21.4], [270, 21.4]], p: 11 }, pane: { sides: [[0, 15.4], [180, 15.4], [66, 15.6], [114, 15.6], [246, 15.6], [294, 15.6], [90, 16.8], [270, 16.8]], p: 13 }, lens: [.60, 0], secAt: 0,
    face: [['fill', '#090a0a'], ...[.66, .74, .82, .90, .98, 1.06, 1.14, 1.22].map(r => ['line', r, .007, '#c9cfc6']), ['roman', .84, .34, '#f0f3ea', [0, 1, 2, 4, 5, 7, 8, 10, 11], .52], ['disc', 0, 0, .615, '#0b0c0c'], ['line', .615, .008, '#c9cfc6'], ['text', 'CARTIER', 0, .40, .105, '#f0f3ea', 'serif', .05], ['text', 'AUTOMATIC', 0, .135, .050, '#f0f3ea', 'sans', .04],
      ['sub', -.37, -.10, .20, { ground: '#0b0c0c', edge: '#e9ede3', ink: '#e9ede3', marks: [30, .12, .016], nums: { 10: '5', 40: '20', 50: '25' }, size: .34, hand: 0, tone: '#e9ede3' }], ['sub', 0, -.37, .20, { ground: '#0b0c0c', edge: '#e9ede3', ink: '#e9ede3', marks: [12, .16, .018], nums: { 10: '2', 20: '4', 30: '6', 50: '10' }, size: .34, hand: 0, tone: '#e9ede3' }], ['date', .60, 0, .24, .20, '25', '#0b0c0c', '#f0f3ea', '#c9cfc6']],
    hands: { tone: 'steel', lume: '#f3f5ee', hour: ['sword', .50, .11], minute: ['sword', .80, .095], second: ['needle', .84, .012] }, strap: { kind: 'three', tone: 'steel', wide: 20, narrow: .8 },
  },
  speedtimer: {
    tone: 'brushed', dial: 14.9, lugs: 'horn', lugW: 4, crown: { d: 6.6, l: 3 }, push: 'pump', secAt: 0, glass: 'dome',
    ring: { kind: 'insert', w: 4, tone: 'steel', paint: [['fill', '#0b0c0d'], ['nums', .905, .072, '#eceeee', { 9: '400', 12: '300', 15: '250', 18: '200', 20: '180', 22.5: '160', 25.7: '140', 30: '120', 36: '100', 40: '90', 45: '80', 51.4: '70', 60: '60' }, 'sans', 'out', .9], ['curve', 'TACHYMETER', .905, 4.6, .056, '#eceeee', 'sans', .004]] },
    face: [['fill', '#e6e6e0'], ['ticks', .915, .985, 60, .008, '#17181a'], ['ticks', .945, .985, 300, .003, '#17181a'], ['text', 'SEIKO', 0, .50, .112, '#17181a', 'serif', .04], ['text', '✕', 0, .37, .13, '#17181a', 'heavy'],
      ['sub', -.42, 0, .262, { ground: '#0e0f11', edge: '#b9bdc2', ink: '#f1f2f0', marks: [12, .16, .02], fine: 60, nums: { 20: '20', 40: '40', 0: '60' }, size: .27, hand: 0, tone: '#f1f2f0' }], ['sub', .42, 0, .262, { ground: '#0e0f11', edge: '#b9bdc2', ink: '#f1f2f0', marks: [24, .14, .016], nums: { 20: '8', 40: '16', 0: '24' }, size: .27, hand: 25, tone: '#f1f2f0' }], ['sub', 0, -.42, .262, { ground: '#0e0f11', edge: '#b9bdc2', ink: '#f1f2f0', marks: [12, .16, .02], fine: 60, nums: { 20: '20', 40: '40', 0: '60' }, size: .27, hand: 36, tone: '#f1f2f0' }], ['date', .48, -.48, .13, .11, '25', '#f7f7f3', '#17181a', '#8d9196']],
    marks: [['block', [1, 2, 4, 5, 7, 8, 10, 11], .80, .16, .062, 'blackpaint'], ['block', [-.12, .12], .80, .18, .055, 'blackpaint'], ['block', [3, 6, 9], .84, .08, .055, 'blackpaint']], hands: { tone: 'blackpaint', lume, hour: ['pencil', .50, .080], minute: ['pencil', .82, .066], second: ['needle', .90, .012], secTone: 'blackpaint' }, strap: { kind: 'three', tone: 'brushed' },
  },
  pink: {
    tone: 'steel', dial: 14.3, lugs: 'horn', lugW: 4, crown: { d: 6.4, l: 3 }, sun: .12, ring: { kind: 'smooth', w: 4.4 },
    face: [['fill', '#d57fb4'], ['ticks', .90, .96, 60, .010, '#1d181b'], ['text', 'SEIKO', 0, .40, .115, '#1d181b', 'serif', .04], ['nums', .73, .30, '#f6f7f2', { 15: '3', 30: '6', 45: '9' }, 'ownbold', 'up', 1, '#1d181b'], ['text', '660ft = 200m', 0, -.25, .058, '#1d181b', 'bold', .01], ['text', 'PROFESSIONAL', 0, -.32, .052, '#1d181b', 'bold', .02], ['text', 'AUTOMATIC', 0, -.385, .052, '#1d181b', 'bold', .02]],
    marks: [['tri', [0], .74, .25, 0, 'gun'], ['block', [1, 2, 4, 5, 7, 8, 10, 11], .75, .23, .090, 'gun']], hands: { tone: 'gun', lume: '#f6f7f2', hour: ['mercedes', .50, .074], minute: ['pencil', .84, .080], second: ['lolly', .84, .013] }, strap: { kind: 'three', tone: 'steel' },
  },
  sarb: {
    tone: 'steel', dial: 16.2, lugs: 'horn', lugW: 3.8, crown: { d: 6, l: 3 }, sun: .06, ring: { kind: 'smooth', w: 2.7 },
    face: [['fill', '#07080a'], ['ticks', .945, .985, 60, .006, '#cfd3d6'], ['date', .67, 0, .16, .15, '25', '#0b0c0e', '#f1f2f3', '#e4e7ea'], ['text', 'SEIKO', 0, .40, .108, '#eef0f2', 'serif', .04], ['text', 'Automatic', 0, -.33, .085, '#dfe2e6', 'script'], ['text', '23 JEWELS', 0, -.415, .044, '#dfe2e6', 'sans', .04]],
    marks: [['baton', without(0, 3), .785, .23, .060], ['baton', [-.15, .15], .785, .23, .052]], hands: { tone: 'steel', hour: ['dauphine', .54, .13], minute: ['dauphine', .86, .10], second: ['needle', .90, .010] }, strap: { kind: 'leather', ink: '#9c5a24', grain: 'plain', stitch: '#ecd0a4' },
  },
  curren: {
    tone: 'steel', dial: 17, lugs: 'block', lugW: 4.2, crown: { d: 7, l: 3.2 }, push: 'pump', secAt: 0, sun: .6, ring: { kind: 'slope', w: 3.1 },
    face: [['sun', '#16788a', .09], ['fade', 'rgba(0,10,14,0)', 'rgba(0,8,12,.94)', .30, .92], ['ring', .865, 1, '#0a1114'], ['line', .865, .008, '#9fb0b4'], ['ticks', .875, .915, 60, .008, '#dbe4e6'], ['nums', .955, .050, '#9fb0b4', { 2.5: '12.5', 7.5: '13.5', 12.5: '14.5', 17.5: '15.5', 22.5: '16.5', 27.5: '17.5', 32.5: '18.5', 37.5: '19.5', 42.5: '20.5', 47.5: '21.5' }, 'sans', 'out'], ['text', 'CURREN', 0, .455, .100, '#eef3f4', 'serif', .04], ['text', 'CHRONOGRAPH', 0, .375, .046, '#eef3f4', 'sans', .04],
      ['sub', -.40, .06, .235, { ink: '#e6eef0', edge: 'rgba(230,238,240,.35)', marks: [12, .16, .018], nums: { 10: '10', 20: '20', 40: '40', 50: '50' }, size: .28, hand: 30, tone: '#e6eef0' }], ['sub', .40, .06, .235, { ink: '#e6eef0', edge: 'rgba(230,238,240,.35)', marks: [24, .14, .014], nums: { 10: '4', 20: '8', 40: '16', 50: '20' }, size: .28, hand: 9, tone: '#e6eef0' }], ['sub', 0, -.41, .265, { ink: '#e6eef0', edge: '#e6eef0', marks: [60, .10, .010], nums: { 15: '15', 30: '30', 45: '45', 0: '60' }, size: .26, hand: 36, tone: '#e6eef0' }], ['date', .44, -.44, .12, .11, '25', '#f3f5f5', '#12181a', '#aab4b7']],
    marks: [['block', without(6), .755, .17, .058], ['block', [6], .79, .10, .058]], hands: { tone: 'steel', lume: '#eef3f2', hour: ['pencil', .48, .072], minute: ['pencil', .76, .062], second: ['needle', .84, .012] }, strap: { kind: 'three', tone: 'steel', bold: true },
  },
  chronoxl: {
    tone: 'steel', dial: 19, lugs: 'horn', lugW: 4, crown: { d: 7, l: 3.2 }, push: 'pump', secAt: 0, sun: .75, ring: { kind: 'smooth', w: 2.8 },
    face: [['sun', '#1d3d92', .10], ['ticks', .945, .985, 60, .006, '#e6ebf5'], ['nums', .81, .165, '#f5f7fb', { 0: '12', 5: '1', 10: '2', 15: '3', 20: '4', 25: '5', 30: '6', 35: '7', 40: '8', 45: '9', 50: '10', 55: '11' }, 'sans'], ['text', 'TISSOT', 0, .60, .105, '#f5f7fb', 'sans', .02], ['text', '1853', 0, .515, .050, '#f5f7fb', 'sans', .02],
      ['sub', -.36, .20, .235, { ground: '#17337c', ink: '#eef2fa', marks: [30, .12, .014], nums: { 10: '5', 20: '10', 30: '15', 40: '20', 50: '25', 0: '30' }, size: .26, hand: 0, tone: '#f5f7fb' }], ['sub', .36, .20, .235, { ground: '#17337c', ink: '#eef2fa', marks: [10, .18, .016], nums: { 12: '2', 24: '4', 36: '6', 48: '8', 0: '10' }, size: .26, hand: 0, tone: '#f5f7fb' }], ['sub', 0, -.40, .255, { ground: '#17337c', ink: '#eef2fa', marks: [60, .12, .010], nums: every(10, 10, 60), size: .24, hand: 36, tone: '#f5f7fb' }], ['date', .50, -.36, .13, .10, '25', '#f3f5f8', '#17202f', '#aab3c4']],
    hands: { tone: 'steel', lume: '#fbfbf8', hour: ['syringe', .50, .070], minute: ['syringe', .80, .058], second: ['needle', .88, .011] }, strap: { kind: 'three', tone: 'brushed' },
  },
  neutra: {
    tone: 'gun', dial: 19.2, lugs: 'horn', lugW: 3.4, crown: { d: 6, l: 2.8 }, push: 'mushroom', secAt: 0, sun: .16, ring: { kind: 'smooth', w: 2.4 },
    face: [['grain', '#143138', .05], ['ticks', .935, .975, 60, .005, '#d79c7c'], ['roman', .80, .19, '#dca687', [0], .8], ['text', 'FOSSIL', 0, .42, .085, '#eae3dc', 'sans', .04],
      ['sub', .42, 0, .235, { ground: '#0f262c', ink: '#d9cfc7', marks: [12, .14, .014], hand: 0, tone: '#dca687' }], ['line', .15, .005, 'rgba(217,207,199,.25)', .42, 0], ['line', .09, .005, 'rgba(217,207,199,.25)', .42, 0], ['sub', -.42, 0, .235, { ground: '#0f262c', ink: '#d9cfc7', marks: [24, .12, .012], hand: 25, tone: '#dca687' }], ['line', .15, .005, 'rgba(217,207,199,.25)', -.42, 0], ['line', .09, .005, 'rgba(217,207,199,.25)', -.42, 0], ['sub', 0, -.42, .26, { ground: '#0f262c', edge: '#eae3dc', ink: '#eae3dc', marks: [31, .08, .010], nums: { 7.7: '4', 15.5: '8', 23.2: '12', 31: '16', 38.7: '20', 46.4: '24', 54.2: '28' }, size: .20, hand: 48, tone: '#dca687' }]],
    marks: [['baton', [1, 2, 4, 5, 7, 8, 10, 11], .80, .23, .020, 'rose'], ['baton', [3, 6, 9], .84, .12, .020, 'rose']], hands: { tone: 'rose', hour: ['leaf', .48, .072], minute: ['leaf', .78, .060], second: ['needle', .88, .010] }, strap: { kind: 'leather', ink: '#87431b', grain: 'plain', stitch: '#5d2a10' },
  },
  casiorose: {
    tone: 'gun', dial: 17.4, lugs: 'horn', lugW: 4, crown: { d: 6.4, l: 3 }, push: 'pump', secAt: 0, sun: .5, ring: { kind: 'slope', w: 3, tone: 'rose' },
    face: [['sun', '#1a4460', .10], ['ring', .70, 1, '#090d12'], ['line', .70, .008, '#e6b39a'], ['ticks', .94, .985, 60, .006, '#e6b39a'], ['nums', .80, .23, '#f3cdb9', { 0: '12' }, 'ownbold'], ['text', 'CASIO', 0, .50, .095, '#eef2f5', 'bold', .06], ['text', 'WR 50M', 0, .42, .046, '#eef2f5', 'sans', .04],
      ['sub', -.40, 0, .245, { ground: '#0c1a26', edge: '#e6b39a', ink: '#dfe6ec', marks: [12, .16, .018], nums: { 0: '24', 30: '12' }, size: .28, hand: 25, tone: '#f3cdb9' }], ['sub', .40, 0, .245, { ground: '#0c1a26', edge: '#e6b39a', ink: '#dfe6ec', marks: [7, .2, .018], hand: 42, tone: '#f3cdb9' }], ['sub', 0, -.41, .245, { ground: '#0c1a26', edge: '#e6b39a', ink: '#dfe6ec', marks: [31, .10, .010], nums: { 15: '8', 30: '16', 45: '24', 0: '31' }, size: .26, hand: 48, tone: '#f3cdb9' }]],
    marks: [['block', without(0), .82, .19, .058, 'rose']], hands: { tone: 'rose', lume: '#ffeee6', hour: ['pencil', .48, .095], minute: ['pencil', .78, .078], second: ['needle', .90, .015], secTone: 'red' }, strap: { kind: 'three', tone: 'gun' },
  },
  parker: {
    tone: 'gold', dial: 14.7, lugs: 'block', lugW: 3.6, crown: { d: 6, l: 2.8 }, push: 'pump', secAt: 0, sun: .10, ring: { kind: 'stones', w: 4.7 },
    face: [['pearl', '#ece2cc'], ['line', .855, .006, '#6b5532'], ['ticks', .87, .905, 60, .006, '#6b5532'], ['nums', .952, .060, '#4a3a1e', { 5: '05', 10: '10', 15: '15', 20: '20', 25: '25', 30: '30', 35: '35', 40: '40', 45: '45', 50: '50', 55: '55', 0: '60' }, 'sans', 'read'], ['line', .56, .030, '#2f2a22'], ['nums', .71, .21, '#8a6426', { 0: '12' }, 'ownbold'], ['text', 'MICHAEL KORS', 0, .36, .072, '#2f2a22', 'sans', .06],
      ['sub', -.38, -.02, .235, { ground: '#eee6d4', edge: '#c79a4a', ink: '#4a3a1e', marks: [30, .12, .014], nums: { 20: '10', 40: '20', 0: '30' }, size: .27, hand: 0, tone: '#a9762c' }], ['sub', .38, -.02, .235, { ground: '#eee6d4', edge: '#c79a4a', ink: '#4a3a1e', marks: [24, .14, .014], nums: { 15: '6', 30: '12', 45: '18', 0: '24' }, size: .27, hand: 25, tone: '#a9762c' }], ['sub', 0, -.40, .235, { ground: '#eee6d4', edge: '#c79a4a', ink: '#4a3a1e', marks: [12, .16, .016], fine: 60, nums: { 20: '20', 40: '40', 0: '60' }, size: .27, hand: 36, tone: '#a9762c' }], ['date', .47, -.47, .12, .11, '25', '#fbf7ee', '#2f2a22', '#c79a4a']],
    marks: [['stone', [1, 2, 3, 4, 5, 7, 8, 9, 10, 11], .74, .066, 0, 'gold']], hands: { tone: 'gold', lume: '#fffaf0', hour: ['pencil', .44, .070], minute: ['pencil', .74, .058], second: ['needle', .80, .011] }, strap: { kind: 'three', tone: 'gold' },
  },
  malachite: {
    tone: 'rose', dial: 12.9, crown: { d: 3.6, l: 1.9, tone: 'rose' }, lugs: null, edge: { cut: [24, 32, 17.4, 60] }, pane: [18.4, 25.8, 13.6, 70],
    face: [['malachite'], ['text', 'XII', 0, .745, .24, '#f2d8c8', 'roman', 0, 0, .72], ['text', 'VI', 0, -.745, .24, '#f2d8c8', 'roman', 0, 0, .72], ['text', 'LOLA ROSE', 0, .375, .115, '#f6e6db', 'serif', .10], ['text', 'LONDON', 0, .275, .062, '#f6e6db', 'sans', .10]],
    marks: [['baton', [1, 2, 3, 4, 5, 7, 8, 9, 10, 11], .84, .125, .020, 'rose']], hands: { tone: 'rose', hour: ['leaf', .40, .065], minute: ['leaf', .60, .055], second: ['needle', .56, .010] }, strap: { kind: 'leather', ink: '#16181b', grain: 'plain', wide: 16, thick: 2.6 },
  },
  goldie: {
    tone: 'gold', dial: 10.6, crown: { d: 3.2, l: 1.9 }, lugs: null, edge: { cut: [22, 28, 14.6, 60] }, pane: [15.6, 21.2, 10.8, 70], sun: .5,
    face: [['sun', '#d6d1c6', .08], ['text', 'XII', 0, .71, .27, '#a47a2c', 'roman', 0, 0, .74], ['text', 'QUARTZ', 0, -.43, .125, '#332d22', 'sans', .04]],
    marks: [['baton', without(0), .82, .15, .034, 'gold']], hands: { tone: 'gold', hour: ['dauphine', .40, .12], minute: ['dauphine', .62, .095], second: ['needle', .56, .012] }, strap: { kind: 'five', tone: 'gold', wide: 13, narrow: .8 },
  },
  gmb2100: {
    tone: 'brushed', dial: 15.6, lugs: null, buttons: 4, edge: { sides: [[0, 24.4], [180, 24.4], [90, 22.2], [270, 22.2], [45, 22.8], [135, 22.8], [225, 22.8], [315, 22.8]], p: 40 },
    ring: { kind: 'eight', w: 5.6, tone: 'brushed', paint: [['fill', '#cfd2d6'], ['curve', 'G-SHOCK', .875, 0, .080, '#3a3d42', 'heavy', .012], ['curve', 'PROTECTION', .875, 30, .080, '#3a3d42', 'heavy', .012, true], ['curve', 'LIGHT', .885, 9.4, .042, '#5b5f66', 'bold', .008], ['curve', 'START', .885, 20.8, .042, '#5b5f66', 'bold', .008], ['curve', 'MODE', .885, 39.2, .042, '#5b5f66', 'bold', .008], ['curve', 'ADJUST', .885, 50.6, .042, '#5b5f66', 'bold', .008]] },
    face: [['sun', '#7ecbde', .10], ['ring', .87, 1.02, '#2a86a0'], ['ticks', .90, .985, 60, .014, '#c4ecf4'], ['text', 'G-SHOCK', 0, .47, .115, '#1c2d33', 'heavy', .02], ['text', 'CASIO', 0, .365, .070, '#1c2d33', 'bold', .06], ['sub', -.44, -.06, .26, { ground: '#8fd3e2', edge: '#e6f5f8', ink: '#1c2d33', marks: [14, .22, .016], hand: 38, tone: '#eef6f8' }], ['octagon', .33, -.40, .62, .30, .07, '#11171a', '#dfeef2', .014], ['lcd', '12-25', .08, -.40, .15, '#a9d5de', '#1b2427'], ['text', 'WR20BAR', .44, .10, .050, '#1c2d33', 'sans', .02]],
    marks: [['block', H, .775, .17, .095, 'gun']], hands: { tone: 'gun', lume: '#f6f9f9', hour: ['pencil', .46, .125], minute: ['pencil', .74, .105] }, strap: { kind: 'three', tone: 'brushed', wide: 25, bold: true, narrow: .78 },
  },
  gm2100: {
    tone: 'brushed', dial: 15.6, lugs: null, buttons: 4, edge: { sides: [[0, 24], [180, 24], [90, 22.2], [270, 22.2], [45, 22.8], [135, 22.8], [225, 22.8], [315, 22.8]], p: 40 },
    ring: { kind: 'eight', w: 5.6, tone: 'brushed', paint: [['fill', '#b4b3b8'], ['curve', 'G-SHOCK', .875, 45, .080, '#2b2a30', 'heavy', .012], ['curve', 'PROTECTION', .875, 15, .080, '#2b2a30', 'heavy', .012], ['curve', 'LIGHT', .885, 6.4, .042, '#4b4a52', 'bold', .008], ['curve', 'START', .885, 23.4, .042, '#4b4a52', 'bold', .008], ['curve', 'MODE', .885, 36.6, .042, '#4b4a52', 'bold', .008], ['curve', 'ADJUST', .885, 53.4, .042, '#4b4a52', 'bold', .008]] },
    face: [['grain', '#35323e', .05], ['ring', .87, 1.02, '#1d1b24'], ['ticks', .90, .985, 60, .014, '#8d8a98'], ['text', 'G-SHOCK', 0, .47, .115, '#c9c7d2', 'heavy', .02], ['text', 'CASIO', 0, .365, .070, '#c9c7d2', 'bold', .06], ['sub', -.44, -.06, .26, { ground: '#24222c', edge: '#a9a6b4', ink: '#c9c7d2', marks: [14, .22, .016], hand: 38, tone: '#e6e4ec' }], ['octagon', .33, -.40, .62, .30, .07, '#0c0c10', '#a9a6b4', .014], ['lcd', '12-25', .08, -.40, .15, '#c98a4e', '#19161a'], ['text', 'WR20BAR', .44, .10, .050, '#c9c7d2', 'sans', .02]],
    marks: [['block', H, .775, .17, .095, 'gun']], hands: { tone: 'gun', lume: '#f1f0e6', hour: ['pencil', .46, .125], minute: ['pencil', .74, .105] }, strap: { kind: 'resin', ink: '#141417', wide: 26 },
  },
  applewatch: {
    tone: 'black', digital: true, soft: true, edge: { sides: [[0, 22.5], [90, 19], [180, 22.5], [270, 19]], p: 5.2 }, pane: { sides: [[0, 21], [90, 17.5], [180, 21], [270, 17.5]], p: 5.6 }, crown: { d: 6.6, l: 1.5, at: 11.2, tone: 'gun' }, lugs: null,
    face: [['fill', '#020203'], ['text', '@h', 0, .335, .94, '#f4f4f2', 'numbers', -.02], ['text', '@m', 0, -.375, .94, '#f4f4f2', 'numbers', -.02]], strap: { kind: 'resin', ink: '#17181a', wide: 24, narrow: .94 },
  },
  a158: {
    tone: 'steel', digital: true, edge: { cut: [33.2, 36.8, 20.9, 60] }, pane: [26.4, 29, 16, 70], buttons: 4, lugs: null,
    face: [['fill', '#0a0d16'], ['octagon', 0, 0, 1.70, 1.88, .36, null, '#2c49b4', .060], ['octagon', 0, 0, 1.58, 1.76, .33, null, '#c9ccd2', .010], ['text', 'CASIO', -.38, .71, .155, '#eef0f2', 'bold', .04], ['text', 'ALARM CHRONO', .34, .71, .074, '#d9b26a', 'bold', .02], ['text', 'LIGHT', -.52, .53, .062, '#eef0f2', 'sans', .02], ['text', '24HR', .54, .53, .062, '#eef0f2', 'sans', .02], ['rect', 0, 0, 1.40, .88, .03, '#c9ccd2'], ['glass', 0, 0, 1.36, .84, '#b9b8a4', '#a9a892'], ['lcd', 'FR', -.14, .245, .17, '#1d1f1c', 'rgba(20,22,18,.05)'], ['lcd', '25', .36, .245, .17, '#1d1f1c', 'rgba(20,22,18,.05)'], ['lcd', '10:09', -.60, -.13, .32, '#1d1f1c', 'rgba(20,22,18,.05)'], ['lcd', '36', .37, -.18, .20, '#1d1f1c', 'rgba(20,22,18,.05)'], ['rect', -.26, -.67, .92, .15, .02, '#2c49b4'], ['text', 'WATER RESIST', -.26, -.672, .098, '#f0e2b4', 'bold', .04], ['rect', .50, -.67, .34, .15, .04, null, '#c23b34', .014], ['text', 'WR', .50, -.672, .11, '#d8534b', 'heavy', .04]],
    strap: { kind: 'pressed', tone: 'steel', wide: 20 },
  },
  mnmlst: {
    tone: 'bronze', dial: 14.4, lugs: null, edge: { sides: [0, 45, 90, 135, 180, 225, 270, 315].map(a => [a, 19.8]), p: 90 }, crown: { d: 4.8, l: 2.4 }, sun: .55, ring: { kind: 'eight', w: 4.6, hammer: true },
    face: [['sun', '#1a1b1e', .10], ['text', 'MNMLST', 0, .44, .078, '#d9a274', 'sans', .42]], marks: [['baton', without(0), .84, .17, .021, 'bronze'], ['baton', [-.075, .075], .84, .17, .019, 'bronze']],
    hands: { tone: 'bronze', hour: ['baton', .52, .030], minute: ['baton', .82, .026], second: ['needle', .86, .010] }, strap: { kind: 'prx', tone: 'bronze', wide: 25, narrow: .68 },
  },
};
