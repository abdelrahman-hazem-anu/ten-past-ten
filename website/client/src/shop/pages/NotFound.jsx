import { Link, useTitle } from '../../core/router.jsx';

const TICKS = Array.from({ length: 60 }, (_, m) => m);
/** Error 404, on a watch whose battery is flat: it stopped at 4:04, and the thin hand still tries. */
export default function NotFound({ what = 'There is no page at this address.' }) {
  useTitle('Stopped at 4:04, Ten Past Ten', 'This page is not here.');
  return (
    <main id="main" className="lost"><div className="wrap lost-in">
      <svg className="lost-dial" viewBox="-100 -100 200 200" aria-hidden="true">
        <circle className="lost-plate" r="98" />{TICKS.map(m => <path key={m} className={m % 5 ? 'thin' : 'thick'} d={m % 5 ? 'M0-93V-87' : 'M0-93V-78'} transform={`rotate(${m * 6})`} />)}
        <path className="lost-hour" d="M-4 12-3-48 0-54 3-48 4 12Z" transform="rotate(122)" /><path className="lost-minute" d="M-3 14-2-80 0-86 2-80 3 14Z" transform="rotate(24)" />
        <g className="lost-second"><path d="M-.8 24V-84H.8V24Z" /><circle r="4.500" /></g>
      </svg>
      <div className="lost-text"><h1>This page stopped at 4:04</h1><p className="lead">{what} The rest of the shop is still running.</p><div className="row"><Link className="btn btn-main" to="/watches">See the watches</Link><Link className="btn" to="/">Start the day again</Link></div></div>
    </div></main>
  );
}
