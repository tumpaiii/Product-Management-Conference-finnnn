import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { REVIEW_AVATARS } from '@/assets/conference-photos';
import { PARTNERS, type PageRoute } from '@/components/conference';
import { useMotionGallery } from '@/components/useMotionGallery';

interface TestimonialsProps {
  isDialogOpen: boolean;
  onNavigate: (route: PageRoute) => void;
}

const sampleTestimonials = [
  {
    role: 'Product manager',
    quote: 'A good product talk gives me something concrete to try in my next planning session.',
    image: REVIEW_AVATARS[0],
  },
  {
    role: 'UX researcher',
    quote: 'I want to hear which customer questions changed a team’s direction and how they followed up.',
    image: REVIEW_AVATARS[1],
  },
  {
    role: 'Startup founder',
    quote: 'Working through a real trade-off with another founder is the kind of conversation I come for.',
    image: REVIEW_AVATARS[2],
  },
  {
    role: 'Design lead',
    quote: 'I’m looking for better ways to get design, product and engineering to agree on what to test first.',
    image: REVIEW_AVATARS[3],
  },
  {
    role: 'Product strategist',
    quote: 'The most valuable conversations are the ones that help me explain what we’re choosing to leave off the roadmap.',
    image: REVIEW_AVATARS[4],
  },
  {
    role: 'Engineering lead',
    quote: 'I want to compare notes with teams that have shipped AI features and can talk honestly about where they struggled.',
    image: REVIEW_AVATARS[5],
  },
  {
    role: 'Growth lead',
    quote: 'I’m curious how other teams decide which activation problems are worth solving before they spend on acquisition.',
    image: REVIEW_AVATARS[6],
  },
  {
    role: 'Product designer',
    quote: 'A hands-on workshop gives me a chance to try an idea, ask questions and see how someone else approaches the same problem.',
    image: REVIEW_AVATARS[7],
  },
];

export function Testimonials({ isDialogOpen, onNavigate }: TestimonialsProps) {
  const sponsorGalleryRef = useMotionGallery(28, isDialogOpen);
  const panelsRef = useRef<HTMLDivElement>(null);
  const [panelsVisible, setPanelsVisible] = useState(false);

  useEffect(() => {
    const el = panelsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPanelsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="testimonials" className="room-testimonials section-pad" aria-labelledby="room-testimonials-title">
        <div className="room-testimonials-layout">
          <div className="room-testimonials-intro">
            <h2 id="room-testimonials-title">Perspectives from the room</h2>
            <p>Sample testimonials for this conference preview.</p>
            <div className="room-reviewer-strip" aria-hidden="true">
              {sampleTestimonials.slice(0, 6).map(({ role, image }) => (
                <img src={image} alt="" width="32" height="32" loading="lazy" key={role} />
              ))}
            </div>
          </div>
          {[
            { side: 'start', reviews: sampleTestimonials.slice(0, 4) },
            { side: 'end', reviews: sampleTestimonials.slice(4) },
          ].map(({ side, reviews }) => (
            <div className={`room-testimonials-column room-testimonials-column--${side}`} key={side}>
              {reviews.map(({ role, quote, image }) => (
                <figure className="room-testimonial" key={role}>
                  <div className="room-testimonial-body">
                    <div className="room-testimonial-stars" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={16} fill="currentColor" />)}
                    </div>
                    <blockquote><p>“{quote}”</p></blockquote>
                  </div>
                  <figcaption>
                    <img src={image} alt="" width="60" height="60" loading="lazy" />
                    <div><strong>{role}</strong><span>Sample review</span></div>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="venue" className="venue-section section-pad">
        <div className="venue-background" aria-hidden="true" />
        <div className="section-intro">
          <h2>San Francisco.</h2>
          <p>
            A city shaped by bold ideas. Meet fellow product people, exchange perspectives and make
            room for what comes next.
          </p>
        </div>

        <div
          ref={panelsRef}
          className="venue-panels"
          role="img"
          aria-label="Three-panel photograph of the Golden Gate Bridge and San Francisco Bay"
        >
          <div className={`venue-panel reveal-item ${panelsVisible ? 'in-view' : ''}`} />
          <div className={`venue-panel reveal-item ${panelsVisible ? 'in-view' : ''}`} />
          <div className={`venue-panel reveal-item ${panelsVisible ? 'in-view' : ''}`} />
        </div>

        <div className="venue-details">
          <div>
            <span>WHEN</span>
            <p>September 16–17, 2027</p>
          </div>
          <div>
            <span>WHERE</span>
            <p>
              San Francisco, California
              <br />
              <small>Exact venue to be announced</small>
            </p>
          </div>
          <a
            href="/venue/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/venue/');
            }}
          >
            Explore the venue ↗
          </a>
        </div>
      </section>

      <section id="partners" className="partners-section">
        <h2>Product ecosystem</h2>
        <div
          ref={sponsorGalleryRef}
          className="motion-gallery sponsor-gallery"
          tabIndex={0}
          aria-label="Product ecosystem logos, illustrative partnership layout"
        >
          {PARTNERS.map((partner) => (
            <div key={`p1-${partner.name}`} className="sponsor-logo">
              <img src={partner.icon} alt="" loading="lazy" />
              <span>{partner.name}</span>
            </div>
          ))}
          {PARTNERS.map((partner) => (
            <div key={`p2-${partner.name}`} className="sponsor-logo" aria-hidden="true">
              <img src={partner.icon} alt="" loading="lazy" />
              <span>{partner.name}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
