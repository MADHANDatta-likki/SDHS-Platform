import { useEffect } from 'react';
import { usePublicList, type PublicEvent, type PublicPhoto } from './api';
import { PAGES, canonical } from './seo';
import { STATIC_PHOTOS } from './photos';
import { SAMPLE_EVENTS } from './sampleEvents';
import About from './pages/About';
import Contact from './pages/Contact';
import Events from './pages/Events';
import Faq from './pages/Faq';
import Gallery from './pages/Gallery';
import Programs from './pages/Programs';
import Home from './pages/Home';
import Legal from './pages/Legal';
import { privacy, terms } from './legal';
import { usePath } from './router';
import { Footer, Header } from './ui';

export default function App() {
  const path = usePath();
  useEffect(() => {
    const p = PAGES[path] ?? PAGES['/'];
    document.title = p.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', p.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical(PAGES[path] ? path : '/'));
  }, [path]);
  const live = usePublicList<PublicEvent>('/events');
  const events = import.meta.env.DEV && live?.length === 0 ? SAMPLE_EVENTS : live; // sample data: dev preview only
  const photos = usePublicList<PublicPhoto>('/gallery?limit=24');
  // Static photos stand in until office staff flag photos for the site (see photos.ts).
  const list = photos?.length ? photos : STATIC_PHOTOS;
  return (
    <>
      <Header />
      <main id="main">
        {path === '/about' ? <About />
          : path === '/events' ? <Events events={events} />
          : path === '/faq' ? <Faq />
          : path === '/programs' ? <Programs />
          : path === '/gallery' ? <Gallery photos={list} loading={false} />
          : path === '/contact' ? <Contact />
          : path === '/privacy' ? <Legal doc={privacy} other={{ to: '/terms', label: 'Read the Terms of Use' }} />
          : path === '/terms' ? <Legal doc={terms} other={{ to: '/privacy', label: 'Read the Privacy Policy' }} />
          : <Home events={events} photos={list} />}
      </main>
      <Footer />
    </>
  );
}
