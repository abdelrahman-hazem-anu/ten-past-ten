// Filtering happens in the browser: the whole shop is one small list, so every choice answers at once.
import { fitOf } from './fit.js';
import { byHour } from './time.js';

export const RUNS = { battery: 'Battery', itself: 'Winds itself', hand: 'Wound by hand', digital: 'Digits, no hands' };
export const WIDTHS = { small: ['Up to 38 mm', w => w <= 38], middle: ['39 to 42 mm', w => w > 38 && w < 42.6], large: ['43 mm and more', w => w >= 42.6] };
const FAMILIES = [
  ['Black', '#0c0c0f', /black|charcoal/i], ['Grey', '#5d6065', /graphite|grey|gray/i], ['Silver', '#cfd2d5', /steel|silver/i], ['White', '#f5f2ec', /white|cream|pearl/i],
  ['Blue', '#1c3f80', /blue|teal/i], ['Green', '#2d6a4d', /green|mint|teal/i], ['Gold', '#c99a5b', /gold|champagne|gilt/i], ['Pink', '#e79cbd', /pink|rose/i],
];
export const families = items => FAMILIES.filter(([, , test]) => items.some(p => p.colours.some(c => test.test(c.name)))).map(([name, hex]) => ({ name, hex }));
const inFamily = (p, name) => { const f = FAMILIES.find(x => x[0] === name); return !!f && p.colours.some(c => f[2].test(c.name)); };
const plain = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), list = v => (v || '').split(',').filter(Boolean);

export const readFilters = q => ({ category: q.get('category') || '', maker: q.get('maker') || '', q: q.get('q') || '', who: q.get('who') || '', runs: list(q.get('runs')), width: list(q.get('width')), colour: list(q.get('colour')), sale: q.get('sale') === '1', fits: q.get('fits') === '1', sort: q.get('sort') || '' });
export const used = f => f.runs.length + f.width.length + f.colour.length + (f.maker ? 1 : 0) + (f.who ? 1 : 0) + (f.sale ? 1 : 0) + (f.fits ? 1 : 0) + (f.q ? 1 : 0);
const TESTS = {
  category: (p, f) => !f.category || p.category === f.category,
  maker: (p, f) => !f.maker || p.maker === f.maker,
  who: (p, f) => !f.who || p.audience === f.who || p.audience === 'unisex',
  runs: (p, f) => !f.runs.length || f.runs.includes(p.model?.runs),
  width: (p, f) => !f.width.length || f.width.some(w => p.model?.wide && WIDTHS[w]?.[1](p.model.wide)),
  colour: (p, f) => !f.colour.length || f.colour.some(c => inFamily(p, c)),
  sale: (p, f) => !f.sale || p.was > p.price,
  fits: (p, f, wrist) => { if (!f.fits || !wrist) return true; const fit = fitOf(p.model, wrist); return !!fit && fit.id !== 'over'; },
  q: (p, f) => { if (!f.q) return true; const hay = plain([p.name, p.maker, p.categoryName, p.short, p.model?.moment, p.model?.at, RUNS[p.model?.runs], ...p.colours.map(c => c.name)].filter(Boolean).join(' ')); return plain(f.q).split(/\s+/).every(w => hay.includes(w)); },
};
/** `skip` leaves one filter out, to count what each of its choices would bring. */
const passes = (p, f, wrist, skip) => Object.entries(TESTS).every(([k, test]) => k === skip || test(p, f, wrist));
const wide = p => p.model?.wide || 999, SORTS = { new: (a, b) => b.isNew - a.isNew || b.id - a.id, 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, 'size-asc': (a, b) => wide(a) - wide(b), name: (a, b) => (a.maker + a.name).localeCompare(b.maker + b.name) };
export const find = (items, f, wrist) => { const out = items.filter(p => passes(p, f, wrist)); return SORTS[f.sort] ? out.sort(SORTS[f.sort]) : byHour(out); };
export const countWith = (items, f, wrist, key, value) => items.filter(p => passes(p, f, wrist, key) && TESTS[key](p, { ...f, [key]: Array.isArray(f[key]) ? [value] : value }, wrist)).length;
