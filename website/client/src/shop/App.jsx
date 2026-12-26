import { lazy, Suspense, useEffect } from 'react';
import Account from '../common/Account.jsx';
import BagSheet from '../common/Bag.jsx';
import { Toast } from '../common/bits.jsx';
import Checkout, { Thanks } from '../common/Checkout.jsx';
import SignIn from '../common/SignIn.jsx';
import Track from '../common/Track.jsx';
import { match, useRoute } from '../core/router.jsx';
import { lamp } from './fx/lamp.js';
import About from './pages/About.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Watch from './pages/Watch.jsx';
import Watches from './pages/Watches.jsx';
import Wrist from './pages/Wrist.jsx';
import Bar from './parts/Bar.jsx';
import Foot from './parts/Foot.jsx';
import '../common/common.css';
import './styles/base.css';
import './styles/bar.css';
import './styles/evening.css';
import './styles/home.css';
import './styles/watches.css';
import './styles/watch.css';
import './styles/wrist.css';

const Admin = lazy(() => import('../admin/AdminApp.jsx'));
const ROUTES = [['/', Home], ['/watches', Watches], ['/watches/:slug', Watch], ['/wrist', Wrist], ['/about', About], ['/checkout', Checkout], ['/thanks', Thanks], ['/sign-in', SignIn], ['/sign-up', () => <SignIn join />], ['/account', Account], ['/track', Track]];

export default function App() {
  const { path } = useRoute(), admin = path === '/admin' || path.startsWith('/admin/');
  useEffect(() => { document.documentElement.dataset.side = admin ? 'admin' : 'shop'; }, [admin]);
  useEffect(() => admin ? undefined : lamp(), [admin]);
  if (admin) return <Suspense fallback={null}><Admin /></Suspense>;
  for (const [pattern, Page] of ROUTES) { const found = match(pattern, path); if (found) return <><Bar /><Page {...found} /><Foot /><BagSheet /><Toast /></>; }
  return <><Bar /><NotFound /><Foot /><BagSheet /><Toast /></>;
}
