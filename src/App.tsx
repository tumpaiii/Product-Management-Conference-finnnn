import React, { useCallback, useEffect, useState } from 'react';
import {
  PANELS,
  POLICIES,
  type PageRoute,
  type PanelKey,
  type PassKey,
  type PolicyKey,
  type SpeakerData,
} from '@/components/conference';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Features, type ExpandedGalleryItem } from '@/components/Features';
import { Benefits } from '@/components/Benefits';
import { Testimonials } from '@/components/Testimonials';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { InnerPages } from '@/components/InnerPages';
import { Modal } from '@/components/ui/Modal';
import { RegistrationModal } from '@/components/ui/RegistrationModal';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/lineup/',
  '/schedule/',
  '/about/',
  '/workshops/',
  '/community/',
  '/tickets/',
  '/venue/',
];

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'Product Room — A conference for product people',
  '/lineup/': 'Lineup — ROOM',
  '/schedule/': 'Schedule — ROOM',
  '/about/': 'About — ROOM',
  '/workshops/': 'Workshops — ROOM',
  '/community/': 'Community — ROOM',
  '/tickets/': 'Tickets — ROOM',
  '/venue/': 'Venue — ROOM',
};

function normalizeRoute(pathname: string): PageRoute {
  if (!pathname || pathname === '/') return '/';
  const withTrailing = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return VALID_ROUTES.includes(withTrailing as PageRoute) ? (withTrailing as PageRoute) : '/';
}

type ActiveModalState =
  | { type: 'none' }
  | { type: 'registration'; pass: PassKey }
  | { type: 'panel'; key: Exclude<PanelKey, 'about'> }
  | { type: 'gallery'; item: ExpandedGalleryItem }
  | { type: 'policy'; key: PolicyKey }
  | { type: 'speaker'; speaker: SpeakerData };

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );
  const [modal, setModal] = useState<ActiveModalState>({ type: 'none' });

  const isDialogOpen = modal.type !== 'none';

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
    document.body.classList.toggle('inner-page', route !== '/');
  }, [route]);

  const navigate = useCallback((targetRoute: PageRoute, hash?: string) => {
    const nextUrl = hash ? `${targetRoute}${hash}` : targetRoute;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute(targetRoute);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const openPanel = useCallback(
    (panel: PanelKey) => {
      if (panel === 'about') {
        if (route !== '/') {
          navigate('/', '#about');
        } else {
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
      setModal({ type: 'panel', key: panel });
    },
    [route, navigate]
  );

  const closeModal = useCallback(() => setModal({ type: 'none' }), []);

  return (
    <>
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenRegistration={(pass = 'conference') => setModal({ type: 'registration', pass })}
      />

      {route === '/' ? (
        <main>
          <Hero
            onOpenRegistration={(pass = 'conference') => setModal({ type: 'registration', pass })}
            onOpenPanel={openPanel}
          />
          <About isDialogOpen={isDialogOpen} onOpenPanel={openPanel} />
          <Features
            onExpand={(item) => setModal({ type: 'gallery', item })}
          />
          <Benefits />
          <Testimonials isDialogOpen={isDialogOpen} onNavigate={navigate} />
          <CTA onSelectPass={(pass) => setModal({ type: 'registration', pass })} />
          <FAQ />
          <Footer
            onNavigate={navigate}
            onOpenPolicy={(key) => setModal({ type: 'policy', key })}
          />
        </main>
      ) : (
        <>
          <InnerPages
            route={route}
            onNavigate={navigate}
            onOpenRegistration={(pass = 'conference') => setModal({ type: 'registration', pass })}
            onOpenSpeakerProfile={(speaker) => setModal({ type: 'speaker', speaker })}
          />
          <Footer
            onNavigate={navigate}
            onOpenPolicy={(key) => setModal({ type: 'policy', key })}
          />
        </>
      )}

      <RegistrationModal
        open={modal.type === 'registration'}
        initialPass={modal.type === 'registration' ? modal.pass : 'conference'}
        onClose={closeModal}
      />

      <Modal
        open={modal.type === 'panel'}
        onClose={closeModal}
      >
        {modal.type === 'panel' && (
          <>
            <span className="dialog-kicker">{PANELS[modal.key].kicker}</span>
            <h2 id="dialog-title">{PANELS[modal.key].title}</h2>
            <p>{PANELS[modal.key].description}</p>
            <ul className="topic-list">
              {PANELS[modal.key].topics.map((topic) => (
                <li key={topic}>
                  {topic}
                  <span>↗</span>
                </li>
              ))}
            </ul>
            <p className="dialog-note">{PANELS[modal.key].note}</p>
          </>
        )}
      </Modal>

      <Modal
        open={modal.type === 'gallery'}
        onClose={closeModal}
        className="gallery-dialog"
      >
        {modal.type === 'gallery' && (
          <>
            <span className="expanded-kicker">{modal.item.kicker}</span>
            <h2 id="dialog-title">{modal.item.title}</h2>
            <p>{modal.item.description}</p>
            <img className="expanded-media" src={modal.item.image} alt={modal.item.kicker} />
            <ul className="expanded-list">
              {modal.item.list.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
            <button
              type="button"
              className="expanded-button"
              onClick={() => {
                closeModal();
                document.querySelector('#agenda')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore the agenda ↗
            </button>
          </>
        )}
      </Modal>

      <Modal open={modal.type === 'policy'} onClose={closeModal}>
        {modal.type === 'policy' && (
          <>
            <h2 id="dialog-title">{POLICIES[modal.key].title}</h2>
            <p>{POLICIES[modal.key].body}</p>
          </>
        )}
      </Modal>

      <Modal open={modal.type === 'speaker'} onClose={closeModal}>
        {modal.type === 'speaker' && (
          <>
            <img
              className="speaker-dialog-photo"
              src={modal.speaker.image}
              alt={modal.speaker.name}
            />
            <h2 id="dialog-title">{modal.speaker.name}</h2>
            <p>
              <strong>{modal.speaker.role}</strong>
              <br />
              {modal.speaker.company}
            </p>
            <p>{modal.speaker.bio}</p>
            <p className="dialog-note">
              Profile shown for this conference concept. Participation is not confirmed.
            </p>
            <a
              className="inner-button"
              href="/schedule/"
              onClick={(e) => {
                e.preventDefault();
                closeModal();
                navigate('/schedule/');
              }}
            >
              Explore the programme ↗
            </a>
          </>
        )}
      </Modal>
    </>
  );
}
