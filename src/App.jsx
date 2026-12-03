import { AppProvider, useApp } from './context/AppContext.jsx';
import Layout from './components/layout/Layout.jsx';
import Loader from './components/common/Loader.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Gallery from './pages/Gallery.jsx';
import FilterKafe from './pages/FilterKafe.jsx';
import Cafe from './pages/Cafe.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const PAGES = {
  home: Home,
  story: About,
  experiences: Services,
  gallery: Gallery,
  'filter-kafe': FilterKafe,
  cafe: Cafe,
  enquire: Contact,
};

function Router() {
  const { route, introDone, finishIntro } = useApp();
  const Page = PAGES[route] || NotFound;

  return (
    <>
      {!introDone && <Loader onDone={finishIntro} />}
      <Layout>
        <Page />
      </Layout>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
