// Your wrist against a watch. All numbers are millimetres, except the wrist, which people know in centimetres.
import { useEffect, useState } from 'react';
import config from '../../../shop.config.js';

const WRIST = config.id + '.wrist', CARD = config.id + '.card', WORDS = config.id + '.words';
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
/** Something this browser remembers, the same in every part of the page. */
function useKept(key, fallback) {
  const [v, set] = useState(() => read(key, fallback));
  useEffect(() => { const f = e => { if (e.detail === key || e.key === key) set(read(key, fallback)); }; addEventListener('kept', f); addEventListener('storage', f); return () => { removeEventListener('kept', f); removeEventListener('storage', f); }; }, [key]); // eslint-disable-line
  return [v, next => { set(next); try { localStorage.setItem(key, JSON.stringify(next)); dispatchEvent(new CustomEvent('kept', { detail: key })); } catch { /* private window: it lasts for this visit */ } }];
}
/** Your wrist in centimetres, or 0 when you have not said it yet. */
export const useWrist = () => { const [v, set] = useKept(WRIST, 0); return [v >= 12 && v <= 23 ? v : 0, set]; };
/** How many page pixels make one real millimetre on this screen, or 0 when it has not been held against a bank card. */
export const useTrueSize = () => { const [v, set] = useKept(CARD, 0); return [v > 1.5 && v < 12 ? v : 0, set]; };
export const useWords = () => { const [v, set] = useKept(WORDS, ''); return [typeof v === 'string' ? v.slice(0, 80) : '', set]; };

export const TYPICAL = 17, CARD_WIDE = 85.6, CARD_HIGH = 53.98;
/** How wide a wrist is from above. A wrist is an oval, about a third of its way round. */
export const across = wrist => wrist * 10 * .325;
export const strapOf = wrist => wrist <= 16 ? 'Short' : wrist <= 18.5 ? 'Regular' : 'Long';
export const STRAPS = { Short: 'up to 16 cm', Regular: '16 to 18.5 cm', Long: 'over 18.5 cm' };
const SAYS = [
  [.74, 'small', 'Sits small and light', 'It leaves room on both sides, the way dress watches used to.'],
  [.93, 'well', 'Sits well', 'The ends stay on your wrist, with a little to spare.'],
  [1.005, 'just', 'Just fits', 'From edge to edge. You will know that you are wearing it.'],
  [9, 'over', 'Hangs over the edge', 'The ends stand out past your wrist. A sleeve will find them.'],
];
/** What a watch does on a wrist: { id, title, text, share }. Watches without measures have none. */
export function fitOf(model, wrist) { if (!model?.high || !wrist) return null; const share = model.high / across(wrist), [, id, title, text] = SAYS.find(s => share <= s[0]); return { id, title, text, share }; }
