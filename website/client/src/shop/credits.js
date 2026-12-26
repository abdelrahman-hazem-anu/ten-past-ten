// Who took the photographs of which watch. All of them come from unsplash.com.
export const WHO = {
  daydate: 'Stephen Olmo', moonswatch: 'Dennis Mettler', timex: 'Puru Raj', casiorose: 'Rishabh Mathew', seiko5: 'Lewis Hayden', gm2100: 'Sohaim Siddiquee', expedition: 'YearOne', a158: 'Divyang Parmar',
  edifice: 'Venkatesan P', pelagos: 'Joshua Katt', gmb2100: 'YASH18', citizen: 'Quentin Mahe', submariner: 'Patrick Langwallner', presage: 'Ethan Rougon', khaki: 'N1CE', blackbay: 'Bruno van der Kraan',
  bambino: 'Gazdag Zalán', speedtimer: 'Paul Cuoco', gmt: 'Paul Cuoco', applewatch: 'Klim Musalimov', speedmaster: 'Hans Gaber', pink: 'Paul Cuoco', parker: 'King Buwa', fossil: 'Jack Carter',
  nereide: 'Tim Schmidbauer', a168: 'The Design Lady', swarovski: 'Laura Chouette', chronoxl: 'Tim Offermans', goldie: 'César O’Neill', titane: 'Tim Schmidbauer', nate: 'Nayyer Younas', malachite: 'Lola Rose',
  curren: 'VVS', skeleton: 'Dwij Mistry', illuminator: 'Ilias Gainutdinov', neutra: 'Robert Torres', gshock: 'Suhas Hanjar', daytona: 'Atelier by Vineeth', datejust: 'Yash Parashar', dalas: 'Raindrops Photography',
  seamaster: 'Tim Schmidbauer', marlin: 'Maxim Simonov', roadster: 'Thibault Lam Tran', favre: 'Horology Hands', mnmlst: 'Suhas Hanjar', prospex: 'Puneet Kaul', sarb: 'Paul Cuoco', prx: 'Eric van Dijk',
};
/** The large pictures: the front page with its wheels, and the head of the list. */
export const SCENES = ['Lucas Santos', 'Andrey Strizhkov'];
export const HOW_MANY = new Set([...Object.values(WHO), ...SCENES]).size;
