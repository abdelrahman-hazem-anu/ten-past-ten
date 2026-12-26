import { Trouble } from '../../common/bits.jsx';
import { useTitle } from '../../core/router.jsx';
import { useLoad } from '../../core/store.jsx';
import Engrave from '../parts/Engrave.jsx';
import Evening from '../parts/Evening.jsx';
import Fresh from '../parts/Fresh.jsx';
import Kinds from '../parts/Kinds.jsx';
import Makers from '../parts/Makers.jsx';
import Now from '../parts/Now.jsx';
import Runs from '../parts/Runs.jsx';
import Same from '../parts/Same.jsx';
import Scale from '../parts/Scale.jsx';

export default function Home() {
  const { data, error, reload } = useLoad('/products'), items = data?.items;
  useTitle('Ten Past Ten: 48 watches, one for every half hour', 'Forty-eight real watches, one for every half hour of the day. See them in large photographs, check them against your wrist, have the back engraved.');
  return (
    <main id="main" className="home">
      <Evening items={items} />
      {error && <div className="wrap"><Trouble error={error} retry={reload} /></div>}
      {items?.length ? <><Fresh items={items} /><Runs items={items} /><Now items={items} /><Kinds items={items} /></> : <section className="fresh" />}
      <Engrave />
      {items?.length > 0 && <><Same items={items} /><Scale items={items} /><Makers items={items} /></>}
    </main>
  );
}
