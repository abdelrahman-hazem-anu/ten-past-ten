// Everything Ten Past Ten sells. The server reads this once, when it builds a new database.
// After that the admin pages are the place to change products, prices and stock.
// Forty-eight watches, one for every half hour of the day. Every watch has real photographs (credits are on the About page) and, as its last picture, a 3D model. models.js says how that model looks.
import { models } from './models.js';

const straps = ['Short', 'Regular', 'Long'];
export const sizeOrder = straps;

export const categories = [
  { slug: 'everyday', name: 'Everyday', blurb: 'For days with no plan, and for days with too many.', sort: 1 },
  { slug: 'dress', name: 'Dress', blurb: 'Thin ones, quiet ones, and three that sparkle.', sort: 2 },
  { slug: 'chrono', name: 'Chronographs', blurb: 'A stopwatch inside a watch. Eggs, laps, moon landings.', sort: 3 },
  { slug: 'dive', name: 'Dive and travel', blurb: 'For water, and for other time zones.', sort: 4 },
  { slug: 'digital', name: 'Digital', blurb: 'No hands. Just the answer.', sort: 5 },
];

// The lists are written in rough numbers. This spreads them, so only a few lengths run low.
let row = 0; const shelf = n => { row++; return n > 2 ? n * 2 + row % 3 : n; };

// Of the dearest ones there are never more than two, so nobody is warned before they are gone.
/** `at` is the minute of the day this watch has in the shop, `moment` what we call that minute. `mm` holds width, thickness and height from lug to lug. */
function watch({ slug, at, moment, dial, hex, mm, movement, glass, water, stock = [3, 7, 4], shots, more = [], ...rest }) {
  const [wide, thick, high, strap] = mm, sure = rest.about ? 'about ' : ''; delete rest.about;
  return {
    was: null, featured: false, audience: 'unisex',
    slug, ...rest,
    specs: [
      { label: 'Case', value: `${sure}${wide} mm wide, ${thick} mm thick` }, { label: 'Movement', value: movement },
      ...(glass ? [{ label: 'Glass', value: glass }] : []), ...(water ? [{ label: 'Water', value: water }] : []), ...more.map(([label, value]) => ({ label, value })),
    ],
    model: { at, moment, runs: models[slug].digital ? 'digital' : /automatic/i.test(movement) ? 'itself' : /hand/i.test(movement) ? 'hand' : /quartz/i.test(movement) ? 'battery' : undefined, wide, thick, high, band: strap, ...models[slug] },
    images: shots.map((alt, i) => ({ file: `/watches/${slug}-${i + 1}.webp`, alt, role: ['main', 'alt', 'detail'][i], colour: dial })),
    colours: [{ name: dial, hex, sizes: straps.map((s, i) => [s, shelf(stock[i]), rest.price > 1e5 ? 0 : 3]) }],
  };
}

export const products = [
  // ------------------------------------------------------------------ Middle watch, midnight to four
  watch({
    slug: 'daydate', name: 'Day-Date 36', maker: 'Rolex', category: 'dress', price: 985000, at: '00:00', moment: 'Tomorrow', dial: 'Champagne', hex: '#c9a457', about: true,
    short: 'At midnight the day and the date change together.',
    description: 'Solid yellow gold, the weekday written out in full, and a ring of fine folds that throws the light around the room. Stay up once and watch both windows jump.',
    mm: [36, 12, 43.5, 20], movement: 'Automatic chronometer', glass: 'Sapphire, with a lens on the date', water: '100 metres', stock: [0, 1, 0],
    shots: ['Gold Rolex Day-Date on a grey cushion', 'Gold Rolex Day-Date half turned, dark green behind it', 'The champagne dial of the Rolex Day-Date, with the weekday at the top'], featured: true, popularity: 1, addedDaysAgo: 3,
  }),
  watch({
    slug: 'moonswatch', name: 'MoonSwatch', maker: 'Omega and Swatch', category: 'chrono', price: 14900, at: '00:30', moment: 'Open late', dial: 'Black', hex: '#1b1b1c',
    short: 'A watch for people who look up.',
    description: 'Swatch made the moon watch again in bioceramic: light, warm to the touch, and a twentieth of the price. The photographer put the moon behind it, so we gave it half past midnight.',
    mm: [42, 13.3, 47.3, 20], movement: 'Quartz chronograph', glass: 'Plastic, box shaped', water: '30 metres',
    shots: ['Black MoonSwatch in front of a full moon', 'Black MoonSwatch in the dark, half turned', 'The black dial of the MoonSwatch from close by'], stock: [4, 8, 5], featured: true, popularity: 90, addedDaysAgo: 70,
  }),
  watch({
    slug: 'timex', name: 'Black dial, steel bracelet', maker: 'Timex', category: 'dress', price: 6400, was: 7900, at: '01:10', moment: 'Small hours', dial: 'Black', hex: '#111214', about: true,
    short: 'Twelve thin markers, three thin hands, nothing to explain.',
    description: 'In the dark only the edges of this one catch the light, which is how we found it. By day it goes with a shirt, and it does not ask which one.',
    mm: [40, 9, 47, 20], movement: 'Quartz', glass: 'Mineral', water: '50 metres',
    shots: ['Timex with a black dial on folded black cloth', 'Timex with a black dial, half on black and half on white cloth', 'Timex with a black dial, only its edges lit'], popularity: 70, addedDaysAgo: 190,
  }),
  watch({
    slug: 'casiorose', name: 'Blue chronograph, rose ring', maker: 'Casio', category: 'chrono', price: 7400, at: '01:40', moment: 'One more song', dial: 'Blue and rose', hex: '#1d3a52', about: true, audience: 'men',
    short: 'Made for rooms where the light is low.',
    description: 'A dark blue dial, a ring in rose gold colour and one red hand. Under a lamp you see the ring first, then the twelve, and then that it is late.',
    mm: [43, 11, 50, 22], movement: 'Quartz chronograph', glass: 'Mineral', water: '50 metres',
    shots: ['Casio chronograph with a blue dial and a rose gold ring in red light', 'Casio chronograph in the dark, only its ring lit', 'The blue dial and red hand of the Casio chronograph from close by'], popularity: 65, addedDaysAgo: 16,
  }),
  watch({
    slug: 'seiko5', name: 'Seiko 5 Sports', maker: 'Seiko', category: 'dive', price: 15900, at: '02:15', moment: 'Red eye', dial: 'Blue', hex: '#16264f',
    short: 'Wears the red and blue ring that pilots made famous.',
    description: 'On a pilot’s watch the two colours split the day from the night. Here they simply look right, on a steel automatic that will swim with you to a hundred metres.',
    mm: [42.5, 13.4, 46, 22], movement: 'Automatic, 41 hours', glass: 'Hardlex', water: '100 metres', more: [['Reference', 'SRPD53K1']],
    shots: ['Seiko 5 Sports with a red and blue ring on a dark cushion', 'Seiko 5 Sports from the side, on its steel bracelet', 'The blue dial of the Seiko 5 Sports from close by'], stock: [4, 8, 5], featured: true, popularity: 90, addedDaysAgo: 240,
  }),
  watch({
    slug: 'gm2100', name: 'G-Shock GM-2100', maker: 'Casio', category: 'everyday', price: 12900, at: '02:50', moment: 'One more fix', dial: 'Dark grey', hex: '#3c3a44',
    short: 'Eight sides of steel round a watch you can drop.',
    description: 'The flat G-Shock, with hands for the time and a small window for everything else. The photographer found it next to a keyboard, which is where we think it lives.',
    mm: [44.4, 11.8, 49.3, 22], movement: 'Quartz, with a small display', glass: 'Mineral', water: '200 metres', more: [['Reference', 'GM-2100']],
    shots: ['Casio G-Shock GM-2100 on a wooden desk, a keyboard behind it', 'Casio G-Shock GM-2100 on the desk, closer', 'The dark dial and steel ring of the G-Shock GM-2100 from close by'], popularity: 95, addedDaysAgo: 12,
  }),
  watch({
    slug: 'expedition', name: 'Expedition chronograph', maker: 'Timex', category: 'chrono', price: 7900, at: '03:00', moment: 'Night shift', dial: 'Black', hex: '#131313',
    short: 'Press the crown and the whole dial lights up.',
    description: 'Made for maps, tents and bad weather, and worn mostly by people who work while others sleep. Every minute has its number, and the strap is woven steel.',
    mm: [43, 12, 50, 20], movement: 'Quartz chronograph', glass: 'Mineral', water: '100 metres', about: true, audience: 'men',
    shots: ['Timex Expedition on a black mesh strap', 'Timex Expedition next to a pocket knife', 'Timex Expedition with a red wallet and two rings, from above'], popularity: 60, addedDaysAgo: 150,
  }),
  watch({
    slug: 'a158', name: 'A158', maker: 'Casio', category: 'digital', price: 2600, at: '03:33', moment: 'Cannot sleep', dial: 'Steel and blue', hex: '#20306a',
    short: 'Everyone borrows it and nobody gives it back.',
    description: 'Steel colour, a blue frame, and numbers you can read across a room. An alarm, a stopwatch, the date, and a small light that is just enough to find the door.',
    mm: [33.2, 8.2, 36.8, 18], movement: 'Quartz, digital', glass: 'Resin', water: 'Rain and hands', stock: [8, 14, 9],
    shots: ['Casio A158 on red leather', 'The display of the Casio A158 from close by', 'The steel bracelet of the Casio A158 on red leather'], popularity: 125, addedDaysAgo: 20,
  }),

  // ------------------------------------------------------------------ Morning watch, four to eight
  watch({
    slug: 'edifice', name: 'Edifice chronograph', maker: 'Casio', category: 'chrono', price: 8900, at: '04:20', moment: 'Layover', dial: 'Black and blue', hex: '#17233f', about: true, audience: 'men',
    short: 'Three small dials, and a blue hand that does the counting.',
    description: 'The grown-up side of Casio. Heavy steel, a ring that turns seconds into speed, and just enough blue to find it in the tray at the airport.',
    mm: [47, 12, 51, 22], movement: 'Quartz chronograph', glass: 'Mineral', water: '100 metres',
    shots: ['Casio Edifice from the front, in blue light', 'Casio Edifice leaning on a phone', 'Casio Edifice and its reflection'], popularity: 60, addedDaysAgo: 120,
  }),
  watch({
    slug: 'pelagos', name: 'Pelagos FXD', maker: 'Tudor', category: 'dive', price: 228000, at: '04:50', moment: 'Cast off', dial: 'Navy blue', hex: '#12314a',
    short: 'Drawn up with the divers of the French Navy.',
    description: 'The bars that hold the strap are one piece with the titanium case, so nothing can let go. The ring counts down instead of up, because under water you want to know how long you still have to swim.',
    mm: [42, 12.8, 52, 22], movement: 'Automatic, 70 hours', glass: 'Sapphire', water: '200 metres', stock: [1, 2, 2],
    shots: ['Tudor Pelagos FXD on a navy and white fabric strap', 'The blue ring and dial of the Tudor Pelagos FXD', 'The square markers of the Tudor Pelagos FXD from close by'], featured: true, popularity: 4, addedDaysAgo: 6,
  }),
  watch({
    slug: 'gmb2100', name: 'Full metal G-Shock', maker: 'Casio', category: 'everyday', price: 29900, at: '05:15', moment: 'First frost', dial: 'Ice blue', hex: '#8fcfe0',
    short: 'A dial the colour of ice in a block of steel.',
    description: 'Steel down to the last link, and charged by any light it finds. It talks to your phone when you ask it to, and leaves you alone when you do not.',
    mm: [44.4, 12.8, 49.8, 22], movement: 'Solar quartz, with a small display', glass: 'Mineral', water: '200 metres', more: [['Reference', 'GM-B2100']],
    shots: ['Full metal Casio G-Shock with an ice blue dial on black', 'Full metal Casio G-Shock from the front', 'Full metal Casio G-Shock on a brown desk, next to a pen'], featured: true, popularity: 75, addedDaysAgo: 8,
  }),
  watch({
    slug: 'citizen', name: 'Automatic, white dial', maker: 'Citizen', category: 'dress', price: 17500, at: '05:50', moment: 'First ferry', dial: 'White', hex: '#e9e9e6', about: true,
    short: 'A plain white dial on a strap that is anything but plain.',
    description: 'No battery: it winds itself while you move. The strap is Kobe leather from Maison Mahé, black, with a surface like knitwork.',
    mm: [39, 11, 46, 20], movement: 'Automatic', glass: 'Sapphire', water: '50 metres',
    shots: ['Citizen with a white dial in front of mountains in the mist', 'Citizen with a white dial on a wrist', 'Citizen with a white dial and its black leather strap, worn'], popularity: 50, addedDaysAgo: 60,
  }),
  watch({
    slug: 'submariner', name: 'Submariner Date', maker: 'Rolex', category: 'dive', price: 645000, at: '06:10', moment: 'First swim', dial: 'Black', hex: '#0f1113',
    short: 'The one that all the others are compared with.',
    description: 'A black ring, white dots, and an hour hand with a circle in it: since 1953 most diving watches have been a version of this one. It goes down to three hundred metres. You do not have to.',
    mm: [41, 12.5, 48, 21], movement: 'Automatic, 70 hours', glass: 'Sapphire, with a lens on the date', water: '300 metres', stock: [1, 1, 1],
    shots: ['Rolex Submariner lying in blue morning light', 'Rolex Submariner from the front, on white', 'The black ring and dial of the Rolex Submariner from close by'], popularity: 2, addedDaysAgo: 5,
  }),
  watch({
    slug: 'presage', name: 'Presage Style 60s', maker: 'Seiko', category: 'dress', price: 23900, at: '06:39', moment: 'Snooze', dial: 'Cream', hex: '#e8e2d6',
    short: 'Looks like 1964 and keeps time like today.',
    description: 'Seiko took the black ring and the thin case from a chronograph it made in 1964. A domed glass, golden hands, and a date you can read before your first coffee.',
    mm: [40.8, 12.2, 47.6, 20], movement: 'Automatic, 41 hours', glass: 'Hardlex, domed', water: '50 metres',
    shots: ['Seiko Presage with a cream dial on a knitted jumper', 'Seiko Presage half turned, on knitwear', 'The cream dial and golden hands of the Seiko Presage'], featured: true, popularity: 60, addedDaysAgo: 34,
  }),
  watch({
    slug: 'khaki', name: 'Khaki Field', maker: 'Hamilton', category: 'everyday', price: 29500, at: '07:25', moment: 'School run', dial: 'White', hex: '#dfe6ea',
    short: 'Every number in its place, nothing in the way.',
    description: 'A field watch: big numbers, a nylon strap you can put in the wash, and a white dial that stays readable when the light does not help.',
    mm: [38, 9.5, 47, 20], movement: 'Swiss made', glass: 'Sapphire', water: '50 metres',
    shots: ['Hamilton Khaki Field on a green nylon strap, next to a phone', 'Hamilton Khaki Field with its strap open, next to a camera', 'The white dial of the Hamilton Khaki Field from close by'], popularity: 50, addedDaysAgo: 18,
  }),
  watch({
    slug: 'blackbay', name: 'Black Bay 58', maker: 'Tudor', category: 'dive', price: 212000, at: '07:40', moment: 'Ironed shirt', dial: 'Black and gilt', hex: '#1d1815',
    short: 'Old gold on black, as divers wore it in 1958.',
    description: 'Named after the year Tudor first went down to two hundred metres. The numbers on the ring have the colour of old gold, and at thirty-nine millimetres it still fits under a cuff.',
    mm: [39, 11.9, 47.8, 20], movement: 'Automatic, 70 hours', glass: 'Sapphire, domed', water: '200 metres', stock: [2, 2, 1],
    shots: ['Tudor Black Bay 58 on a wrist, a striped cuff beside it', 'Tudor Black Bay 58 on a wrist in the shadow of leaves', 'Tudor Black Bay 58 on a wrist, with a striped shirt'], featured: true, popularity: 5, addedDaysAgo: 9,
  }),

  // ------------------------------------------------------------------ Forenoon watch, eight to noon
  watch({
    slug: 'bambino', name: 'Bambino Open Heart', maker: 'Orient', category: 'dress', price: 13500, at: '08:05', moment: 'Cold plunge', dial: 'Pale mint', hex: '#d3e2d2',
    short: 'There is a window in the dial, and something is moving behind it.',
    description: 'The round opening shows the balance wheel, which swings six times a second for as long as you wear it. Everything around it is as plain as fresh snow.',
    mm: [40.5, 11.8, 46.5, 22], movement: 'Automatic, 40 hours', glass: 'Mineral, domed', water: '30 metres',
    shots: ['Orient Bambino standing in the snow', 'Orient Bambino in the snow, in colder light', 'The open heart of the Orient Bambino from close by'], stock: [3, 6, 4], featured: true, popularity: 70, addedDaysAgo: 48,
  }),
  watch({
    slug: 'speedtimer', name: 'Speedtimer Solar', maker: 'Seiko', category: 'chrono', price: 39500, at: '08:45', moment: 'Soft egg', dial: 'White and black', hex: '#e6e6e2',
    short: 'Three black counters on white, and no battery to change.',
    description: 'Light falls through the dial and keeps it running, even after months in a drawer. The counters go up to sixty minutes: enough for an egg, a lap, or a nap.',
    mm: [39, 13.3, 45.5, 20], movement: 'Solar quartz chronograph', glass: 'Sapphire, domed', water: '100 metres', more: [['Reference', 'SSC813']],
    shots: ['Seiko Speedtimer and its reflection on black', 'Seiko Speedtimer from the front, on white', 'Seiko Speedtimer on a wooden table with coffee and coffee beans'], featured: true, popularity: 85, addedDaysAgo: 4,
  }),
  watch({
    slug: 'gmt', name: 'Seiko 5 Sports GMT', maker: 'Seiko', category: 'dive', price: 24900, at: '09:20', moment: 'Second coffee', dial: 'Green', hex: '#0f3a2c',
    short: 'Two time zones, one cup.',
    description: 'The golden hand goes round once a day, so you know what time it is at home. The ring is green where the sun is up and black where it is not.',
    mm: [42.5, 13.6, 46, 22], movement: 'Automatic, 41 hours', glass: 'Hardlex, with a lens on the date', water: '100 metres',
    shots: ['Green Seiko 5 Sports GMT on coffee beans', 'Green Seiko 5 Sports GMT next to an old camera', 'Green Seiko 5 Sports GMT held in two hands'], featured: true, popularity: 70, addedDaysAgo: 26,
  }),
  watch({
    slug: 'applewatch', name: 'Apple Watch, black', maker: 'Apple', category: 'digital', price: 24500, at: '09:41', moment: 'Keynote', dial: 'Black', hex: '#0d0d0e', about: true,
    short: 'Apple shows its phones at 9:41, so that is the minute we gave it.',
    description: 'Numbers as large as the glass allows, and a soft black strap. It counts your steps, rings when somebody calls, and wants to be charged at night, like you.',
    mm: [38, 10.7, 45, 24], movement: 'Rechargeable, digital', glass: 'Hardened glass', water: '50 metres', stock: [6, 9, 7],
    shots: ['Black Apple Watch lying on grey', 'Black Apple Watch from close by, with large numbers', 'Black Apple Watch from the front'], popularity: 90, addedDaysAgo: 15,
  }),
  watch({
    slug: 'speedmaster', name: 'Speedmaster Moonwatch', maker: 'Omega', category: 'chrono', price: 398000, at: '10:10', moment: 'Ten past ten', dial: 'Black', hex: '#121414',
    short: 'The one that went to the moon.',
    description: 'Wound by hand every morning, with a plastic glass that will not splinter, which is one reason NASA took it along. Still made, still wound, still going.',
    mm: [42, 13.2, 47.5, 20], movement: 'Wound by hand', glass: 'Hesalite', water: '50 metres', stock: [1, 2, 1],
    shots: ['Omega Speedmaster on red leather', 'Omega Speedmaster on a white table, next to sunglasses', 'The black dial of the Omega Speedmaster from close by'], popularity: 4, addedDaysAgo: 200,
  }),
  watch({
    slug: 'pink', name: 'Pink dial, three six nine', maker: 'Seiko', category: 'everyday', price: 14500, at: '10:45', moment: 'Piano lesson', dial: 'Pink', hex: '#dd93c4', about: true,
    short: 'A serious watch that picked a cheerful colour.',
    description: 'Under the pink it is all business: steel, an automatic movement, large numbers that glow, and a circle in the hour hand so that you never mix the two up.',
    mm: [39, 12, 46, 20], movement: 'Automatic', water: '200 metres',
    shots: ['Seiko with a pink dial on a page of sheet music', 'Seiko with a pink dial on dark green leather', 'Seiko with a pink dial next to a pair of earphones, flowers in front'], popularity: 75, addedDaysAgo: 11,
  }),
  watch({
    slug: 'parker', name: 'Parker', maker: 'Michael Kors', category: 'dress', price: 13900, was: 16900, at: '11:11', moment: 'Make a wish', dial: 'Mother of pearl', hex: '#e9dcc0', about: true, audience: 'women',
    short: 'Two rows of crystals round a dial of mother of pearl.',
    description: 'Behind the sparkle there is a complete stopwatch with three small dials. It comes to breakfast looking like the evening before, and nobody minds.',
    mm: [39, 12, 45, 20], movement: 'Quartz chronograph', glass: 'Mineral', water: '100 metres', stock: [6, 6, 2],
    shots: ['Gold coloured Michael Kors Parker with a ring of crystals', 'Michael Kors Parker half turned, in warm light', 'The mother of pearl dial of the Michael Kors Parker from close by'], popularity: 80, addedDaysAgo: 14,
  }),
  watch({
    slug: 'fossil', name: 'Black dial, tan strap', maker: 'Fossil', category: 'everyday', price: 8400, at: '11:48', moment: 'Almost lunch', dial: 'Graphite', hex: '#2c2b2c', about: true,
    short: 'One small stone where the twelve should be.',
    description: 'A brushed black dial that changes with every window you pass. The strap starts out the colour of a new saddle and gets better from there.',
    mm: [44, 9, 51, 22], movement: 'Quartz', glass: 'Mineral', water: '50 metres',
    shots: ['Fossil with a black dial on yellow wood', 'Fossil with a black dial and a tan strap on white', 'The brushed black dial of the Fossil from close by'], popularity: 50, addedDaysAgo: 130,
  }),

  // ------------------------------------------------------------------ Afternoon watch, noon to four
  watch({
    slug: 'nereide', name: 'Nereide Aureo', maker: 'Venezianico', category: 'dive', price: 46500, at: '12:00', moment: 'High noon', dial: 'Gold leaf', hex: '#d0a03f', about: true,
    short: 'A diving watch with a dial of gold leaf.',
    description: 'The maker comes from Venice, where people have been putting gold leaf on things for a thousand years. Small grains, small tears, and a glow as soon as the sun finds it.',
    mm: [42, 12, 49, 22], movement: 'Automatic', glass: 'Sapphire', water: '200 metres', stock: [2, 3, 2],
    shots: ['Venezianico Nereide Aureo on yellow leather in the sun', 'Venezianico Nereide Aureo half turned, on yellow leather', 'Venezianico Nereide Aureo on its cushion, lights behind it'], featured: true, popularity: 35, addedDaysAgo: 2,
  }),
  watch({
    slug: 'a168', name: 'A168', maker: 'Casio', category: 'digital', price: 4200, at: '12:40', moment: 'Al dente', dial: 'Black', hex: '#1f1f22',
    short: 'It has an alarm, so the pasta will be fine.',
    description: 'The Casio your maths teacher wore, in smoke grey steel. A stopwatch, an alarm, the date, and a light for the cinema.',
    mm: [36.3, 9.6, 38.6, 18], movement: 'Quartz, digital', glass: 'Resin', water: 'Rain and hands', stock: [7, 12, 8],
    shots: ['The black face of the Casio A168 from close by', 'Casio A168 in grey steel on orange and green', 'Casio A168 on bright green, next to sunglasses'], featured: true, popularity: 120, addedDaysAgo: 300,
  }),
  watch({
    slug: 'swarovski', name: 'Crystal dial, rose gold colour', maker: 'Swarovski', category: 'dress', price: 21500, at: '13:05', moment: 'Long lunch', dial: 'Rose gold', hex: '#d99a7a', about: true, audience: 'women',
    short: 'A ring of crystals round a white dial.',
    description: 'Rose gold colour from end to end, on a bracelet that moves like a chain. Near a window it throws small lights on the tablecloth.',
    mm: [35, 9, 41, 14], movement: 'Quartz', glass: 'Mineral', water: '50 metres', stock: [5, 6, 2],
    shots: ['Swarovski watch between pink leaves', 'Swarovski watch in rose gold colour on white linen', 'Swarovski watch in the sun, with its shadow'], featured: true, popularity: 60, addedDaysAgo: 90,
  }),
  watch({
    slug: 'chronoxl', name: 'Chrono XL', maker: 'Tissot', category: 'chrono', price: 21900, at: '13:45', moment: 'Second half', dial: 'Blue', hex: '#1e3f8f', about: true, audience: 'men',
    short: 'Big white numbers on a blue that moves with the light.',
    description: 'Forty-five millimetres across, so there is room for every number and three counters besides. The long middle hand waits at the top until you start it.',
    mm: [45, 11, 53, 22], movement: 'Quartz chronograph', glass: 'Mineral', water: '100 metres', stock: [2, 5, 6],
    shots: ['Tissot Chrono XL with a blue dial on a dark cushion', 'The three counters of the Tissot Chrono XL', 'The white numbers of the Tissot Chrono XL from close by'], popularity: 60, addedDaysAgo: 17,
  }),
  watch({
    slug: 'goldie', name: 'Small gold rectangle', maker: 'Unsigned', category: 'dress', price: 3400, at: '14:10', moment: 'Flea market', dial: 'Silver and gold', hex: '#e0bd62', about: true, audience: 'women',
    short: 'The dial says Quartz and nothing else.',
    description: 'No name on it, so nobody will ask what it cost. A case with its corners cut, a sunny silver dial with one Roman number, and a chain that sits like a bracelet.',
    mm: [22, 7, 28, 12], movement: 'Quartz', glass: 'Mineral', water: 'Rain and hands', stock: [5, 6, 2],
    shots: ['Small gold coloured watch with a rectangular case and its reflection', 'Small gold coloured watch from the side', 'Small gold coloured watch in daylight, further away'], popularity: 70, addedDaysAgo: 18,
  }),
  watch({
    slug: 'titane', name: 'Seamaster Titane', maker: 'Omega', category: 'everyday', price: 128000, at: '14:35', moment: 'Window seat', dial: 'Graphite', hex: '#3f4146', about: true,
    short: 'Titanium and gold, from an owner who looked after it.',
    description: 'The case and the bracelet are titanium with gold let into the claws, so it weighs much less than you expect. It has been worn before, and we have exactly one.',
    mm: [37, 10, 42, 20], movement: 'Automatic chronometer', glass: 'Sapphire', water: '120 metres', stock: [0, 1, 0],
    shots: ['Omega Seamaster Titane on an oak stand', 'Omega Seamaster Titane on its stand, from the side', 'Omega Seamaster Titane on its stand, further away'], popularity: 3, addedDaysAgo: 12,
  }),
  watch({
    slug: 'nate', name: 'Nate chronograph', maker: 'Fossil', category: 'chrono', price: 11800, was: 13900, at: '15:12', moment: 'Final lap', dial: 'Black', hex: '#15161a', audience: 'men',
    short: 'Big numbers, big watch, no apology.',
    description: 'Fifty millimetres across, so hold it against your wrist first: the page for that is one click away. Black steel, sand coloured numbers, and buttons you can press with gloves on.',
    mm: [50, 13, 58, 24], movement: 'Quartz chronograph', glass: 'Mineral', water: '100 metres', stock: [1, 5, 6],
    shots: ['Fossil Nate on black leather', 'Fossil Nate in black steel on white', 'The sand coloured numbers of the Fossil Nate'], popularity: 50, addedDaysAgo: 260,
  }),
  watch({
    slug: 'malachite', name: 'Malachite rectangle', maker: 'Lola Rose', category: 'dress', price: 8900, at: '15:40', moment: 'Your move', dial: 'Green stone', hex: '#0f6b55', about: true, audience: 'women',
    short: 'A slice of green stone with two hands on it.',
    description: 'Malachite grows in stripes, so no two dials are the same. The case is rose gold colour with eight corners, and the strap is black leather. In the second picture you see it on a mesh strap, playing chess.',
    mm: [24, 7, 35, 16], movement: 'Quartz', glass: 'Mineral', water: 'Rain and hands', stock: [5, 7, 2],
    shots: ['Lola Rose watch with a green malachite dial on green suede', 'Lola Rose watch with a green dial on a chessboard', 'The striped green dial of the Lola Rose watch from close by'], featured: true, popularity: 75, addedDaysAgo: 7,
  }),

  // ------------------------------------------------------------------ Dog watches, four to eight in the evening
  watch({
    slug: 'curren', name: 'Teal chronograph', maker: 'Curren', category: 'chrono', price: 2300, was: 2900, at: '16:05', moment: 'Low tide', dial: 'Teal', hex: '#0f5c6b', about: true, audience: 'men',
    short: 'Looks as if the price has a number missing.',
    description: 'Teal in the middle, almost black at the edge, and steel all the way round. Three small dials, two buttons, and enough weight to feel that it is there.',
    mm: [43, 12, 51, 22], movement: 'Quartz chronograph', glass: 'Mineral', water: '30 metres', stock: [4, 9, 8],
    shots: ['Curren chronograph with a teal dial, half turned in the dark', 'Curren chronograph from the front', 'Curren chronograph standing upright, autumn colours behind it'], popularity: 100, addedDaysAgo: 19,
  }),
  watch({
    slug: 'skeleton', name: 'Blue skeleton automatic', maker: 'Kenneth Cole', category: 'everyday', price: 15600, at: '16:30', moment: 'Home time', dial: 'Blue', hex: '#1d2b4d', about: true, audience: 'men',
    short: 'No dial at all. You look straight into the works.',
    description: 'They left the dial out, so you see the wheels, the bridges and the balance doing their job. A good watch for waiting rooms, and a bad one for meetings.',
    mm: [44, 13, 50, 24], movement: 'Automatic', glass: 'Mineral', water: '50 metres',
    shots: ['Blue Kenneth Cole skeleton watch on a wall in the evening sun', 'Blue Kenneth Cole skeleton watch from the side', 'The wheels inside the Kenneth Cole skeleton watch'], popularity: 40, addedDaysAgo: 40,
  }),
  watch({
    slug: 'illuminator', name: 'Illuminator', maker: 'Casio', category: 'digital', price: 3300, at: '17:10', moment: 'Rush hour', dial: 'Steel', hex: '#c9ccd0', about: true,
    short: 'Four buttons and no notifications.',
    description: 'Time, date, stopwatch, alarm, light. That is the whole list, and the battery lasts for years because of it.',
    mm: [43, 11, 44, 20], movement: 'Quartz, digital', glass: 'Resin', water: '50 metres', stock: [2, 12, 9],
    shots: ['Steel Casio Illuminator on a wrist', 'Steel Casio Illuminator hanging in an autumn tree', 'The display of the Casio Illuminator from close by'], popularity: 110, addedDaysAgo: 330,
  }),
  watch({
    slug: 'neutra', name: 'Neutra chronograph', maker: 'Fossil', category: 'chrono', price: 9900, was: 11900, at: '17:55', moment: 'Five more minutes', dial: 'Blue green', hex: '#17383f', about: true,
    short: 'Quiet colours, brown leather, one Roman twelve.',
    description: 'The dial is somewhere between blue and green and changes its mind during the day. Thin copper markers, three calm counters, and a strap that gets better with every summer.',
    mm: [44, 12, 52, 22], movement: 'Quartz chronograph', glass: 'Mineral', water: '50 metres', stock: [3, 6, 6],
    shots: ['Fossil Neutra on a brown leather strap in the dark', 'Fossil Neutra in a box with other watches', 'The blue green dial of the Fossil Neutra from close by'], popularity: 70, addedDaysAgo: 13,
  }),
  watch({
    slug: 'gshock', name: 'G-Shock GM-5600', maker: 'Casio', category: 'digital', price: 10900, at: '18:20', moment: 'Golden hour', dial: 'Steel and black', hex: '#8d9491',
    short: 'Built to be dropped, dressed in steel.',
    description: 'The square G-Shock of 1983 with a cover of forged steel. It goes two hundred metres down and does not mind the pavement.',
    mm: [43.2, 12.9, 49.6, 22], movement: 'Quartz, digital', glass: 'Mineral', water: '200 metres', stock: [4, 2, 7],
    shots: ['Casio G-Shock in steel on golden cloth', 'Casio G-Shock on golden cloth, further away', 'The dark display of the Casio G-Shock from close by'], featured: true, popularity: 100, addedDaysAgo: 110,
  }),
  watch({
    slug: 'daytona', name: 'Daytona, gold and green', maker: 'Rolex', category: 'chrono', price: 2950000, at: '18:45', moment: 'Pit stop', dial: 'Green', hex: '#0d5138',
    short: 'Named after a race that lasts twenty-four hours.',
    description: 'Solid gold round a green dial, with speeds engraved in the ring: start it at one marker, stop it a kilometre later, and read how fast you went. It is the dearest watch we have, and it shows the same time as the others.',
    mm: [40, 12.2, 47, 20], movement: 'Automatic chronograph, 72 hours', glass: 'Sapphire', water: '100 metres', stock: [0, 1, 0],
    shots: ['Gold Rolex Daytona with a green dial on its stand', 'Gold Rolex Daytona with a green dial, closer', 'The green dial and silver counters of the Rolex Daytona from close by'], featured: true, popularity: 0, addedDaysAgo: 1,
  }),
  watch({
    slug: 'datejust', name: 'Datejust 36, steel and gold', maker: 'Rolex', category: 'dress', price: 690000, at: '19:05', moment: 'Fashionably late', dial: 'Silver', hex: '#e6dcc8',
    short: 'The first of its kind, in 1945, to show the date in a window.',
    description: 'Steel where it gets knocked, gold where it gets looked at. The folded ring catches a candle from three tables away, which helps when you arrive after everyone else.',
    mm: [36, 12, 43.8, 20], movement: 'Automatic, 70 hours', glass: 'Sapphire, with a lens on the date', water: '100 metres', stock: [1, 1, 0],
    shots: ['Rolex Datejust in steel and gold, half in the shade', 'Rolex Datejust on polished dark wood', 'Rolex Datejust from the front, dark red wood below it'], popularity: 2, addedDaysAgo: 10,
  }),
  watch({
    slug: 'dalas', name: 'Pink crystal', maker: 'Dalas', category: 'dress', price: 1950, was: 2400, at: '19:30', moment: 'Curtain up', dial: 'Pink', hex: '#e9a5c4', about: true, audience: 'women',
    short: 'Pink, faceted, and not shy about it.',
    description: 'The edge is cut like a stone, there is glitter between the numbers, and the strap is a fine pink mesh. It was made for a seat in the front row.',
    mm: [36, 9, 42, 16], movement: 'Quartz', glass: 'Mineral', water: 'Rain and hands', stock: [6, 7, 2],
    shots: ['Pink Dalas watch on purple silk', 'Pink Dalas watch upright in pink silk', 'The pink glitter dial of the Dalas watch'], popularity: 80, addedDaysAgo: 22,
  }),

  // ------------------------------------------------------------------ First watch, eight to midnight
  watch({
    slug: 'seamaster', name: 'Seamaster Diver 300M', maker: 'Omega', category: 'dive', price: 236000, at: '20:08', moment: 'The present', dial: 'Black', hex: '#141518', about: true,
    short: 'Good for three hundred metres, and for being unwrapped.',
    description: 'Hollow hands that let the dial through, a ring with a soft wave in its edge, and one red word. The small crown at ten o’clock lets gas out after very deep dives, in case your evening goes that way.',
    mm: [41, 13, 48, 20], movement: 'Automatic chronometer', glass: 'Sapphire, domed', water: '300 metres', stock: [1, 2, 2],
    shots: ['Omega Seamaster on its cushion, golden lights behind it', 'Omega Seamaster with a red ribbon and candles', 'Omega Seamaster on its cushion, further away'], featured: true, popularity: 5, addedDaysAgo: 8,
  }),
  watch({
    slug: 'marlin', name: 'Marlin, wound by hand', maker: 'Timex', category: 'dress', price: 9800, at: '20:30', moment: 'Table for two', dial: 'Silver and gold', hex: '#c9a25a', about: true,
    short: 'Small, golden, and wound by hand.',
    description: 'Thirty-four millimetres, the size men’s watches were before they grew. Wind it in the morning and it runs until the next one.',
    mm: [34, 9, 41, 18], movement: 'Wound by hand', glass: 'Acrylic, domed', water: 'Rain and hands', stock: [2, 4, 1],
    shots: ['Golden Timex Marlin on a red leather strap', 'Golden Timex Marlin with its strap open, under a leaf', 'Golden Timex Marlin lying on black wood'], featured: true, popularity: 50, addedDaysAgo: 80,
  }),
  watch({
    slug: 'roadster', name: 'Roadster chronograph', maker: 'Cartier', category: 'chrono', price: 268000, at: '21:20', moment: 'Night drive', dial: 'Black and white', hex: '#141614', about: true,
    short: 'Shaped like a sports car with the lights off.',
    description: 'Cartier drew it after the bonnet of an old racing car: wide in the middle, narrow at both ends, with Roman numbers that stretch to fill the corners. The lens over the date is the headlamp.',
    mm: [42, 12.5, 48, 19], movement: 'Automatic chronograph', glass: 'Sapphire, with a lens on the date', water: '100 metres', stock: [0, 1, 1],
    shots: ['Cartier Roadster chronograph lying on its steel bracelet', 'Cartier Roadster chronograph from the front, evening light behind it', 'The stretched Roman numbers of the Cartier Roadster from close by'], popularity: 2, addedDaysAgo: 6,
  }),
  watch({
    slug: 'favre', name: 'Orange ring chronograph', maker: 'Favre-Leuba', category: 'chrono', price: 210000, at: '21:47', moment: 'Extra time', dial: 'Black and white', hex: '#d4551c', about: true,
    short: 'Three white counters inside a ring of orange.',
    description: 'Favre-Leuba has been making watches since 1737. This one is how the seventies imagined speed: a cushion of steel, a black dial, and stitching to match the ring.',
    mm: [40, 13, 46, 20], movement: 'Mechanical chronograph', glass: 'Domed', water: '100 metres', stock: [0, 2, 1],
    shots: ['Favre-Leuba chronograph with an orange ring on dark wood', 'Favre-Leuba chronograph on its black strap with orange stitches', 'The three white counters of the Favre-Leuba'], popularity: 3, addedDaysAgo: 9,
  }),
  watch({
    slug: 'mnmlst', name: 'Hammered gold, black dial', maker: 'MNMLST', category: 'everyday', price: 12900, at: '22:10', moment: 'Ten past ten, again', dial: 'Black and gold', hex: '#b07a4a', about: true,
    short: 'The ring looks as if somebody beat it by hand.',
    description: 'Eight sides, a surface full of small dents, and inside it a dial with almost nothing on it. In daylight it is brown. When a lamp comes near it is gold, so we gave it the evening.',
    mm: [40, 10, 46, 24], movement: 'Quartz', glass: 'Mineral', water: '50 metres', stock: [5, 9, 6],
    shots: ['Watch with a hammered gold ring and a black dial on grey cloth', 'Watch with a hammered gold ring on green cloth', 'Watch with a hammered gold ring in the sun, on grey wool'], featured: true, popularity: 95, addedDaysAgo: 1,
  }),
  watch({
    slug: 'prospex', name: 'Prospex 1965 diver', maker: 'Seiko', category: 'dive', price: 62000, at: '22:30', moment: 'Night swim', dial: 'Charcoal', hex: '#3b3835',
    short: 'Two hundred metres down and still easy to read.',
    description: 'A new version of the first diving watch Seiko made, in 1965. The markers glow for hours, and the ring turns one way only, so nobody gets extra minutes by accident.',
    mm: [40.5, 13.2, 47.6, 20], movement: 'Automatic, 70 hours', glass: 'Sapphire', water: '200 metres', more: [['Reference', 'SPB143']], stock: [2, 5, 3],
    shots: ['Seiko Prospex diver from above, on dark leather', 'Seiko Prospex diver with a leather tag', 'Seiko Prospex diver from the side'], popularity: 30, addedDaysAgo: 100,
  }),
  watch({
    slug: 'sarb', name: 'SARB033', maker: 'Seiko', category: 'dress', price: 31500, at: '23:15', moment: 'Last chapter', dial: 'Black', hex: '#141416',
    short: 'They stopped making it, and people never stopped asking.',
    description: 'Polished markers, two pointed hands, twenty-three jewels, and nothing on the dial by accident. It comes on saddle leather that gets darker the more you wear it.',
    mm: [38.4, 11.2, 44.8, 20], movement: 'Automatic, 50 hours', glass: 'Sapphire', water: '100 metres', more: [['Reference', 'SARB033']], stock: [2, 3, 1],
    shots: ['Black Seiko SARB033 on a tan leather strap', 'Black Seiko SARB033 on its tan strap, closer', 'Black Seiko SARB033 upright in the dark'], popularity: 40, addedDaysAgo: 21,
  }),
  watch({
    slug: 'prx', name: 'PRX Powermatic 80', maker: 'Tissot', category: 'everyday', price: 36500, at: '23:45', moment: 'Last bus', dial: 'Blue', hex: '#1c3550',
    short: 'From 1978, and back for good.',
    description: 'Flat sides, a bracelet that grows out of the case, and a blue dial pressed into tiny squares. It runs for eighty hours, so it survives a weekend on the table.',
    mm: [40, 10.9, 44, 27], movement: 'Automatic, 80 hours', glass: 'Sapphire', water: '100 metres', stock: [3, 2, 4],
    shots: ['Tissot PRX with a blue dial from the front', 'Tissot PRX half turned, in the dark', 'The back of the Tissot PRX, with the movement behind glass'], featured: true, popularity: 80, addedDaysAgo: 170,
  }),
];

export const extras = [
  { slug: 'engraving', group: 'The back', name: 'Engraved on the back', detail: 'Up to 80 letters. You see them on the 3D model while you type.', price: 250, needs: 'text', category: null, sort: 1 },
  { slug: 'set-to-you', group: 'Before it leaves', name: 'Set to your time', detail: 'It arrives running, on the right date.', price: 0, needs: 'none', category: null, sort: 2 },
  { slug: 'oak-box', group: 'The box', name: 'Oak box', detail: 'With room for one more.', price: 480, needs: 'none', category: null, sort: 3 },
  { slug: 'nylon', group: 'Second strap', name: 'Nylon strap, blue', detail: 'For the sea, and for the washing-up.', price: 350, needs: 'none', category: 'dive', sort: 4 },
  { slug: 'leather', group: 'Second strap', name: 'Leather strap, black', detail: 'Changes over without tools.', price: 650, needs: 'none', category: 'dress', sort: 5 },
];

export const promos = [
  { code: 'ONTIME', kind: 'percent', value: 10, min_subtotal: 0, startsDaysAgo: 80, endsInDays: 70, max_uses: null, once_per_customer: false, note: '10% off everything' },
  { code: 'FIRSTTICK', kind: 'fixed', value: 400, min_subtotal: 4000, startsDaysAgo: 60, endsInDays: 90, max_uses: 200, once_per_customer: true, note: 'EGP 400 off your first watch' },
  { code: 'TENPASTTEN', kind: 'delivery', value: 0, min_subtotal: 1010, startsDaysAgo: 30, endsInDays: 30, max_uses: null, once_per_customer: false, note: 'Free delivery' },
  { code: 'SUMMERTIME', kind: 'percent', value: 20, min_subtotal: 0, startsDaysAgo: 200, endsInDays: -60, max_uses: null, once_per_customer: false, note: '20% off, summer time only' },
  { code: 'MIDNIGHT', kind: 'percent', value: 15, min_subtotal: 5000, startsDaysAgo: -7, endsInDays: 21, max_uses: 150, once_per_customer: true, note: '15% off for the new year' },
];

// The sample team, for trying the shop. Their passwords are not in the code: see server/lib/logins.js.
export const staff = [
  { first_name: 'Salma', last_name: 'Wahba', email: 'owner@tenpastten.test', role: 'owner' },
  { first_name: 'Hany', last_name: 'Fathy', email: 'manager@tenpastten.test', role: 'manager' },
  { first_name: 'Farida', last_name: 'Zaki', email: 'staff@tenpastten.test', role: 'staff' },
];
export const sampleNotes = { engraving: ['10.10.2026', 'Be on time, Omar', 'For Nadine', 'M. S.', 'Hurry home', 'Since the first bus', 'Never late twice'] };
export const extraShare = .3;                  // how often a made-up order line has an add-on

export const settings = { deliveryFee: 75, freeDeliveryFrom: 5000, announcement: 'Free delivery across Egypt from EGP 5,000' };
