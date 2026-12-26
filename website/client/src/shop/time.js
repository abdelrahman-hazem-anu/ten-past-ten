// The time of day, in numbers and in words, and the six watches of a ship.
import { useEffect, useState } from 'react';

const NAMES = ['midnight', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'noon'];
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'quarter', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const count = n => n < 20 ? ONES[n] : 'twenty' + (n > 20 ? '-' + ONES[n - 20] : '');
/** 24 -> "twenty-four". From thirty on it stays a number. */
export const number = n => n === 15 ? 'fifteen' : n > 0 && n < 30 ? count(n) : String(n);
export const upper = s => s.charAt(0).toUpperCase() + s.slice(1);
const hour = h => NAMES[(h % 24) === 0 ? 0 : (h % 24) === 12 ? 12 : h % 12];

/** 1062 -> "eighteen minutes to six" */
export function words(min) {
  const h = Math.floor(min / 60) % 24, m = Math.floor(min) % 60, to = m > 30, n = to ? 60 - m : m, name = hour(to ? h + 1 : h);
  if (!m) return h % 12 ? name + ' o’clock' : name;
  return `${m === 30 ? 'half' : count(n)}${n % 5 ? n === 1 ? ' minute' : ' minutes' : ''} ${to ? 'to' : 'past'} ${name}`;
}
export const toMin = at => { const [h, m] = at.split(':'); return +h * 60 + +m; };
export const clock = min => { const m = ((Math.floor(min) % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
export const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
/** The minute of the day where you are. It moves on by itself. */
export function useNow() {
  const [min, set] = useState(nowMin);
  useEffect(() => { let t; const go = () => { set(nowMin()); t = setTimeout(go, 60050 - Date.now() % 60000); }; t = setTimeout(go, 60050 - Date.now() % 60000); const back = () => { if (!document.hidden) set(nowMin()); }; document.addEventListener('visibilitychange', back); return () => { clearTimeout(t); document.removeEventListener('visibilitychange', back); }; }, []);
  return min;
}

/** On a ship the day is cut into six watches of four hours. So is this shop. */
export const SHIFTS = [
  { id: 'middle', name: 'Middle watch', from: 0, line: 'For the ones who are still up.' },
  { id: 'morning', name: 'Morning watch', from: 4, line: 'Airports, ferries, alarm clocks.' },
  { id: 'forenoon', name: 'Forenoon watch', from: 8, line: 'Cold water first, then coffee.' },
  { id: 'afternoon', name: 'Afternoon watch', from: 12, line: 'Pasta, sun, a window seat.' },
  { id: 'dog', name: 'Dog watch', from: 16, line: 'The best light of the day.' },
  { id: 'first', name: 'First watch', from: 20, line: 'Dinner, extra time, the last bus.' },
];
export const shiftOf = min => SHIFTS[Math.floor(min / 240) % 6];
export const hours = s => `${clock(s.from * 60)} to ${clock(s.from * 60 + 239)}`;

/** Watches added in the admin pages have no hour of their own, so they get one from their number. */
export const minuteOf = p => p.model?.at ? toMin(p.model.at) : (p.id * 397) % 1440;
export const momentOf = p => p.model?.moment || 'New in';
export const byHour = items => [...items].sort((a, b) => minuteOf(a) - minuteOf(b));
/** The watch whose minute came last: what the shop wears right now. */
export const watchAt = (items, min) => { const all = byHour(items); return all.filter(p => minuteOf(p) <= min).pop() || all[all.length - 1]; };
