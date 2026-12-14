import React, { useEffect, useRef, useState } from 'react';
import {
  AGENDA_DAY_ONE,
  AGENDA_DAY_TWO,
  SPEAKERS,
} from '@/components/conference';

export function Benefits() {
  const [expandedSpeaker, setExpandedSpeaker] = useState(SPEAKERS[0].id);
  const [activeDay, setActiveDay] = useState<1 | 2>(1);
  const agendaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = agendaRef.current?.querySelectorAll<HTMLElement>('.agenda-ribbon');
    if (!cards?.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove('agenda-pending');
        observer.unobserve(target);
      }
    }, { threshold: 0.18 });

    for (const card of cards) {
      if (card.getBoundingClientRect().top >= window.innerHeight) {
        card.classList.add('agenda-pending');
        observer.observe(card);
      }
    }

    return () => observer.disconnect();
  }, [activeDay]);

  const agendaItems = activeDay === 1 ? AGENDA_DAY_ONE : AGENDA_DAY_TWO;

  return (
    <>
      <section id="speakers" className="speakers-section section-pad">
        <div className="section-intro">
          <h2>
            Good people.
            <br />
            Different points of view.
          </h2>
          <p>
            Product thinkers, curious builders and leaders who ask better questions. Select a portrait to meet them.
          </p>
        </div>

        <div className="speaker-accordion" aria-label="Conference speakers">
          {SPEAKERS.map((speaker) => {
            const isExpanded = expandedSpeaker === speaker.id;
            return (
              <button
                key={speaker.id}
                type="button"
                className="speaker-panel"
                aria-pressed={isExpanded}
                aria-label={isExpanded ? `${speaker.name}, ${speaker.role}, ${speaker.company}` : speaker.name}
                onClick={() => setExpandedSpeaker(speaker.id)}
              >
                <img src={speaker.image} alt="" loading="lazy" />
                <span className="speaker-panel-name">{speaker.name}</span>
                {isExpanded && (
                  <span className="speaker-panel-details">
                    <strong>{speaker.name}</strong>
                    <span>{speaker.role}</span>
                    <small>{speaker.company}</small>
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="speaker-picker" role="group" aria-label="Select a speaker">
          {SPEAKERS.map((speaker) => (
            <button
              key={speaker.id}
              type="button"
              aria-label={`Show ${speaker.name}`}
              aria-pressed={expandedSpeaker === speaker.id}
              onClick={() => setExpandedSpeaker(speaker.id)}
            />
          ))}
        </div>
      </section>

      <section id="agenda" className="agenda-section section-pad">
        <div className="section-intro">
          <h2>
            A day with
            <br />
            room for discovery.
          </h2>
          <p>Useful ideas, honest conversations and time to try something new.</p>
        </div>

        <div className="agenda-tabs" aria-label="Choose conference day">
          <button
            type="button"
            className={activeDay === 1 ? 'active' : undefined}
            aria-pressed={activeDay === 1}
            onClick={() => setActiveDay(1)}
          >
            Day 01 · Sep 16
          </button>
          <button
            type="button"
            className={activeDay === 2 ? 'active' : undefined}
            aria-pressed={activeDay === 2}
            onClick={() => setActiveDay(2)}
          >
            Day 02 · Sep 17
          </button>
        </div>

        <div ref={agendaRef} className="agenda-ribbons">
          {agendaItems.map((item) => (
            <article
              key={`${activeDay}-${item.time}`}
              className="agenda-ribbon agenda-scroll-card"
            >
              <time>{item.time}</time>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className="ribbon-symbol" aria-hidden="true">
                {item.symbol}
              </span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
