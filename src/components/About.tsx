import React, { useEffect, useRef, useState } from 'react';
import { IMAGES } from '@/assets';
import { CONFERENCE_PHOTOS } from '@/assets/conference-photos';
import { type PanelKey } from '@/components/conference';

interface AboutProps {
  isDialogOpen: boolean;
  onOpenPanel: (panel: PanelKey) => void;
}

const REEL_FRAMES = [
  { src: CONFERENCE_PHOTOS.aboutArrival, alt: 'Guests arriving at the product conference' },
  { src: CONFERENCE_PHOTOS.aboutLounge, alt: 'Conference guests chatting in a lounge' },
  { src: CONFERENCE_PHOTOS.aboutFacilitators, alt: 'Workshop facilitators gathered around a table' },
];

export function About({ isDialogOpen, onOpenPanel }: AboutProps) {
  const [activeFrame, setActiveFrame] = useState(0);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const revealRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScroll = () => {
      const morph = morphRef.current;
      const sticky = stickyRef.current;
      const panel = revealRef.current;

      if (morph && sticky) {
        const rect = morph.getBoundingClientRect();
        const denom = morph.offsetHeight - window.innerHeight;
        const p = denom > 0 ? Math.max(0, Math.min(1, -rect.top / denom)) : 0;
        sticky.style.setProperty('--p', p.toFixed(4));
      }

      if (panel) {
        const top = panel.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1, (window.innerHeight - top) / (window.innerHeight * 0.95)));
        panel.style.setProperty('--reveal', progress.toFixed(4));
      }
    };

    let queued = false;
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => {
          updateScroll();
          queued = false;
        });
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPaused || document.hidden || isDialogOpen) return;
      setActiveFrame((prev) => (prev + 1) % REEL_FRAMES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, isDialogOpen]);

  return (
    <section id="about" aria-label="About Product Room">
      <div ref={revealRef} className="reel-reveal">
        <div className="reel">
          {REEL_FRAMES.map((frame, index) => (
            <img
              key={frame.alt}
              className={`reel-frame ${index === activeFrame ? 'active' : ''}`}
              src={frame.src}
              alt={frame.alt}
            />
          ))}
          <div className="about-photo-copy">
            <h2>
              Better products begin
              <br />
              with better conversations.
            </h2>
            <p>
              We bring product managers, designers, founders and leaders into one room to share what
              works, challenge assumptions and learn from each other in person.
            </p>
            <button type="button" onClick={() => onOpenPanel('schedule')}>
              Explore the conference <span>↗</span>
            </button>
          </div>
          <button
            type="button"
            className="reel-pause"
            aria-label={isPaused ? 'Play conference photos' : 'Pause conference photos'}
            aria-pressed={isPaused}
            onClick={() => setIsPaused((prev) => !prev)}
          >
            {isPaused ? 'Play ▷' : 'Pause Ⅱ'}
          </button>
        </div>
      </div>

      <div ref={morphRef} className="morph-section" aria-label="Meet the product community">
        <div ref={stickyRef} className="morph-sticky">
          <div className="experimental-word" aria-label="Room">
            <span className="letter-r">R</span>
            <span className="letter-o">O</span>
            <span className="letter-o second-o">O</span>
            <span className="letter-m">M</span>
            <span className="letter-star">✳</span>
          </div>

          <div className="photo-collage">
            <figure className="collage-photo photo-a">
              <img src={CONFERENCE_PHOTOS.aboutKeynote} alt="Attendees listening to a conference speaker" />
              <span className="cursor-label">↖ Strategy</span>
            </figure>
            <figure className="collage-photo photo-b">
              <img src={CONFERENCE_PHOTOS.aboutNotes} alt="Attendees comparing handwritten notes" />
              <span className="cursor-label">↖ Community</span>
            </figure>
            <figure className="collage-photo photo-c">
              <img src={CONFERENCE_PHOTOS.aboutAudience} alt="Audience watching a talk in the auditorium" />
              <span className="cursor-label">↖ Discovery</span>
            </figure>
            <figure className="collage-photo photo-e">
              <img src={IMAGES.session} alt="Learning from a live presentation" />
              <span className="cursor-label">↖ New thinking</span>
            </figure>
          </div>

          <div className="about-manifesto">
            <h2>
              <span>A room for</span>
              <span>better decisions.</span>
            </h2>
            <p>
              Step back from the roadmap to share what works, explore new ideas and decide what to do next.
            </p>
            <button className="manifesto-cta" type="button" onClick={() => onOpenPanel('workshops')}>
              Discover the experience
            </button>
          </div>

          <p className="morph-caption">
            DIFFERENT PERSPECTIVES.
            <br />
            BETTER PRODUCTS.
          </p>
        </div>
      </div>
    </section>
  );
}
