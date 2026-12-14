import { useEffect, useRef } from 'react';
import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { HERO_TRACKS, type PanelKey, type PassKey } from '@/components/conference';

interface HeroProps {
  onOpenRegistration: (pass?: PassKey) => void;
  onOpenPanel: (panel: PanelKey) => void;
}

export function Hero({ onOpenRegistration, onOpenPanel }: HeroProps) {
  const tracksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tracks = tracksRef.current;
    if (!tracks) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previousY = window.scrollY;
    let previousTime = performance.now();
    let velocity = 0;
    let targetX = tracks.scrollLeft;
    let slideHorizontally = false;

    const animate = () => {
      velocity *= 0.76;
      tracks.style.setProperty('--track-scroll-offset', `${velocity.toFixed(2)}px`);

      const remainingX = targetX - tracks.scrollLeft;
      const isSliding = slideHorizontally && Math.abs(remainingX) > 1;
      if (isSliding) tracks.scrollLeft += remainingX * 0.18;

      frame = isSliding || Math.abs(velocity) > 0.1 ? requestAnimationFrame(animate) : 0;
    };

    const updateScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const delta = y - previousY;
      const elapsed = Math.max(16, Math.min(48, now - previousTime));
      previousY = y;
      previousTime = now;
      if (reducedMotion.matches) return;
      const rect = tracks.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      velocity = Math.max(-16, Math.min(16, delta * 150 / elapsed));

      const maxScroll = tracks.scrollWidth - tracks.clientWidth;
      slideHorizontally = maxScroll > 1 && !tracks.matches(':focus-within');
      if (slideHorizontally) {
        const start = window.innerHeight * 0.68;
        const distance = Math.max(180, start - 90);
        const progress = Math.max(0, Math.min(1, (start - rect.top) / distance));
        targetX = progress * maxScroll;
      }
      if (!frame) frame = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      cancelAnimationFrame(frame);
      tracks.style.removeProperty('--track-scroll-offset');
    };
  }, []);

  return (
    <section id="home" className="reference-hero hero-editorial-stage">
      <div className="reference-intro intro-complete">
        <div className="settled-copy">
          <h1>
            More clarity. More impact.
            <br />
            Build better{' '}
            <span>products</span>
          </h1>

          <p className="reference-description">
            Join curious product minds for two days of fresh thinking,
            <br />
            practical conversations and meaningful connections.
          </p>

          <div className="hero-event-highlight">
            <span>
              <Calendar size={16} strokeWidth={1.9} aria-hidden="true" />
              September 16–17, 2027
            </span>
            <span>
              <MapPin size={16} strokeWidth={1.9} aria-hidden="true" />
              San Francisco, CA
            </span>
          </div>

          <div className="reference-actions">
            <button
              type="button"
              className="hero-btn-primary"
              onClick={() => onOpenRegistration('conference')}
            >
              Get tickets
            </button>
            <button
              type="button"
              className="hero-btn-secondary"
              onClick={() => onOpenPanel('schedule')}
            >
              Explore agenda
            </button>
          </div>

          <div ref={tracksRef} className="hero-tracks" role="region" tabIndex={0} aria-label="Explore conference themes">
            {HERO_TRACKS.map((track) => (
              <button
                key={track.label}
                type="button"
                className={`track-card ${track.toneClass}`}
                onClick={() => onOpenPanel(track.panel)}
              >
                <span className="track-top">
                  <span className="track-label">{track.label}</span>
                  <span className="track-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={2.1} />
                  </span>
                </span>
                <h2>
                  {track.titleLine1}
                  <br />
                  {track.titleLine2}
                </h2>
                <img src={track.image} alt={track.alt} />
                <span className="track-foot">{track.foot}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
