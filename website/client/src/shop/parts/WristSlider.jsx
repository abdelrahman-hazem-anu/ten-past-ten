import { TYPICAL } from '../fit.js';

/** Your wrist, on a scale with a mark for every half centimetre. */
export default function WristSlider({ wrist, setWrist, id = 'wrist' }) {
  const v = wrist || TYPICAL;
  return (
    <div className="wrist-slide" style={{ '--at': (v - 13) / 9 }}>
      <div className="wrist-top"><label htmlFor={id}>Your wrist, all the way round</label><output className="num" htmlFor={id}>{wrist ? `${v} cm` : 'Not set'}</output></div>
      <input id={id} type="range" min="13" max="22" step="0.5" value={v} aria-valuetext={`${v} centimetres`} onChange={e => setWrist(+e.target.value)} />
      <div className="wrist-ends" aria-hidden="true"><span>13</span><span>22 cm</span></div>
    </div>
  );
}
