import React, { useEffect, useRef, useState } from 'react';
import { PASS_OPTIONS, type PassKey } from '@/components/conference';

interface CTAProps {
  onSelectPass: (pass: PassKey) => void;
  alwaysVisible?: boolean;
}

export function CTA({ onSelectPass, alwaysVisible = false }: CTAProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(alwaysVisible);

  useEffect(() => {
    if (alwaysVisible) {
      setVisible(true);
      return;
    }
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [alwaysVisible]);

  return (
    <section id="tickets" className="tickets-section section-pad">
      <div className="section-intro">
        <h2>
          Your next perspective
          <br />
          starts here.
        </h2>
        <p>Choose how you want to take part. From wherever you are, there is room for you.</p>
      </div>

      <div ref={gridRef} className="pass-grid">
        {PASS_OPTIONS.map((pass) => (
          <article
            key={pass.key}
            className={`pass-card reveal-item ${visible ? 'in-view' : ''} ${pass.featured ? 'featured' : ''}`}
          >
            {pass.featuredBadge && <span className="pass-badge">{pass.featuredBadge}</span>}
            <h3>{pass.name}</h3>
            <p className="pass-price">
              ${pass.price}
              <span> USD / person</span>
            </p>
            <p>{pass.tagline}</p>
            <button type="button" onClick={() => onSelectPass(pass.key)}>
              {pass.buttonLabel} <span>↗</span>
            </button>
            <ul>
              {pass.features.map((feature) => (
                <li key={feature}>
                  ✓ <span>{feature}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
