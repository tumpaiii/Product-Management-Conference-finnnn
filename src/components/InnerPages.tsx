import React from 'react';
import { IMAGES } from '@/assets';
import { SPEAKERS, type PageRoute, type PassKey, type SpeakerData } from '@/components/conference';
import { CTA } from './CTA';

interface InnerPageProps {
  route: Exclude<PageRoute, '/'>;
  onNavigate: (route: PageRoute) => void;
  onOpenRegistration: (pass?: PassKey) => void;
  onOpenSpeakerProfile: (speaker: SpeakerData) => void;
}

export function InnerPages({
  route,
  onNavigate,
  onOpenRegistration,
  onOpenSpeakerProfile,
}: InnerPageProps) {
  if (route === '/lineup/') {
    return (
      <main>
        <section className="detail-lead">
          <div>
            <span>THE LINEUP</span>
            <h1>
              People with
              <br />a point of view.
            </h1>
            <p>
              Meet the perspectives represented in the ROOM programme, from customer discovery to
              product leadership. Select a profile for a closer look.
            </p>
          </div>
          <img src={IMAGES.program['26202153']} alt="ROOM conference experience" />
        </section>

        <section className="speaker-detail-grid">
          {SPEAKERS.map((speaker) => (
            <article key={speaker.id} className="speaker-detail-card page-reveal visible">
              <img src={speaker.image} alt={speaker.name} loading="lazy" />
              <div>
                <span>{speaker.track}</span>
                <h2>{speaker.name}</h2>
                <p className="profile-role">
                  {speaker.role}
                  <br />
                  {speaker.company}
                </p>
                <p>{speaker.summary}</p>
                <button type="button" onClick={() => onOpenSpeakerProfile(speaker)}>
                  Open profile ↗
                </button>
              </div>
            </article>
          ))}
        </section>

        <div className="detail-end">
          <h2>Make room for a new perspective.</h2>
          <a
            className="inner-button"
            href="/tickets/"
            onClick={(e) => {
              e.preventDefault();
              onOpenRegistration('conference');
            }}
          >
            Explore passes ↗
          </a>
        </div>
      </main>
    );
  }

  if (route === '/schedule/') {
    return (
      <main>
        <section className="detail-lead">
          <div>
            <span>THE SCHEDULE</span>
            <h1>
              Two days.
              <br />A clearer next step.
            </h1>
            <p>
              September 16–17, 2027 · San Francisco. Plan your time across talks, workshops and the
              conversations in between.
            </p>
          </div>
          <img src={IMAGES.program['6949934']} alt="ROOM conference experience" />
        </section>

        <div className="schedule-detail">
          <nav className="schedule-jump" aria-label="Programme days">
            <a href="#day-one">Thursday · Sep 16</a>
            <a href="#day-two">Friday · Sep 17</a>
          </nav>

          <section id="day-one">
            <div className="timeline-heading">
              <span>THURSDAY, SEPTEMBER 16</span>
              <h2>Perspectives & conversations.</h2>
              <p>All times are local to San Francisco: PDT (UTC−7).</p>
            </div>
            {[
              {
                time: '09:00',
                end: '09:45 PDT',
                type: 'Community',
                title: 'Arrival & coffee',
                desc: 'Settle in, meet a few fellow attendees and choose your sessions.',
                meta: 'Open to in-person attendees',
              },
              {
                time: '10:00',
                end: '10:45 PDT',
                type: 'Opening keynote',
                title: 'What makes a product worth building?',
                desc: 'An opening conversation about the choices behind useful products. Explore customer value, focus and the work of saying no.',
                meta: 'Strategy · Main room',
              },
              {
                time: '11:00',
                end: '11:45 PDT',
                type: 'Talk & questions',
                title: 'From assumptions to evidence',
                desc: 'A practical look at framing research questions and choosing experiments that can change your next decision.',
                meta: 'Discovery · Main room',
              },
              {
                time: '12:00',
                end: '13:00 PDT',
                type: 'Break',
                title: 'Lunch & conversations',
                desc: 'Take a break and continue a conversation from the morning.',
                meta: 'Community space',
              },
              {
                time: '13:00',
                end: '13:45 PDT',
                type: 'Panel discussion',
                title: 'AI, with intention',
                desc: 'Start with a customer need, then consider the opportunities and limits of an AI experience.',
                meta: 'AI & product · Main room',
              },
              {
                time: '14:00',
                end: '15:15 PDT',
                type: 'Working session',
                title: 'A roadmap is a set of decisions',
                desc: 'Compare ways to handle competing priorities and make trade-offs visible to your team.',
                meta: 'Leadership · Main room',
              },
              {
                time: '15:30',
                end: '16:15 PDT',
                type: 'Closing conversation',
                title: 'The decisions behind the work',
                desc: 'Share the questions that stayed with you and hear a range of approaches from the room.',
                meta: 'All tracks · Main room',
              },
            ].map((s) => (
              <article key={s.time} className="timeline-session page-reveal visible">
                <div className="session-time">
                  <time>{s.time}</time>
                  <span>{s.end}</span>
                </div>
                <div className="session-copy">
                  <span className="session-type">{s.type}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <small>{s.meta}</small>
                </div>
              </article>
            ))}
          </section>

          <section id="day-two">
            <div className="timeline-heading">
              <span>FRIDAY, SEPTEMBER 17</span>
              <h2>Put ideas to work.</h2>
              <p>Workshop sessions are included in the Conference + Workshops pass.</p>
            </div>
            {[
              {
                time: '09:00',
                end: '09:45 PDT',
                type: 'Community',
                title: 'Coffee & reflections',
                desc: 'Reconnect with people from day one and share a useful takeaway.',
                meta: 'Community space',
              },
              {
                time: '10:00',
                end: '11:15 PDT',
                type: 'Workshop',
                title: 'Prioritise with a purpose',
                desc: 'Work in a small group to frame a product decision, compare trade-offs and explain a clear next step.',
                meta: 'Strategy · Workshop room',
              },
              {
                time: '11:30',
                end: '12:45 PDT',
                type: 'Workshop',
                title: 'From assumption to experiment',
                desc: 'Choose an uncertainty, define what you need to learn and outline a small, useful test.',
                meta: 'Discovery · Workshop room',
              },
              {
                time: '12:45',
                end: '14:00 PDT',
                type: 'Break',
                title: 'Lunch & space to connect',
                desc: 'Take a break before the final working session.',
                meta: 'Community space',
              },
              {
                time: '14:00',
                end: '15:15 PDT',
                type: 'Workshop',
                title: 'Useful AI, thoughtfully built',
                desc: 'Map a customer need, discuss failure cases and sketch a first experience worth testing.',
                meta: 'AI & product · Workshop room',
              },
              {
                time: '15:30',
                end: '16:15 PDT',
                type: 'Closing session',
                title: 'What will you take back?',
                desc: 'Finish with a practical next step and the people you want to stay in touch with.',
                meta: 'All tracks · Main room',
              },
            ].map((s) => (
              <article key={s.time} className="timeline-session page-reveal visible">
                <div className="session-time">
                  <time>{s.time}</time>
                  <span>{s.end}</span>
                </div>
                <div className="session-copy">
                  <span className="session-type">{s.type}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <small>{s.meta}</small>
                </div>
              </article>
            ))}
          </section>
        </div>

        <div className="detail-end">
          <h2>Make room for a new perspective.</h2>
          <a
            className="inner-button"
            href="/tickets/"
            onClick={(e) => {
              e.preventDefault();
              onOpenRegistration('conference');
            }}
          >
            Explore passes ↗
          </a>
        </div>
      </main>
    );
  }

  if (route === '/about/') {
    return (
      <main>
        <section className="detail-lead">
          <div>
            <span>ABOUT ROOM</span>
            <h1>
              Good work starts
              <br />
              with a conversation.
            </h1>
            <p>
              Most product teams are asking difficult questions. What is worth building? What do
              customers need? What should we stop doing? ROOM gives those questions space.
            </p>
          </div>
          <img src={IMAGES.program['1181738']} alt="ROOM conference experience" />
        </section>

        <section className="reading-section page-reveal visible">
          <h2>A little distance from the roadmap.</h2>
          <p>
            For two days, step outside your usual meetings. Hear how other teams make decisions,
            compare approaches and speak with people whose work looks different from yours.
          </p>
          <p>
            The programme connects product strategy, discovery, AI and leadership. Talks introduce
            a point of view; workshops give you time to work through it. The conversations between
            sessions matter just as much.
          </p>
        </section>

        <section className="editorial-detail page-reveal visible">
          <img
            src={IMAGES.program['6949934']}
            alt="A useful day, thoughtfully put together."
            loading="lazy"
          />
          <div>
            <h2>A useful day, thoughtfully put together.</h2>
            <p>We want the experience to feel focused, welcoming and worth your time.</p>
            <ul>
              <li>Talks centred on specific product questions</li>
              <li>Practical workshops with clear takeaways</li>
              <li>Time between sessions to meet people</li>
              <li>Different disciplines in the same conversation</li>
            </ul>
          </div>
        </section>

        <section className="editorial-detail reverse page-reveal visible">
          <img src={IMAGES.program['5668495']} alt="Come with a question." loading="lazy" />
          <div>
            <h2>Come with a question.</h2>
            <p>
              Bring a decision you are working through, an assumption you want to challenge, or
              simply some curiosity.
            </p>
            <ul>
              <li>Product managers and product leaders</li>
              <li>Founders and independent builders</li>
              <li>Designers, researchers and engineers</li>
            </ul>
          </div>
        </section>

        <div className="detail-end">
          <h2>Make room for a new perspective.</h2>
          <a
            className="inner-button"
            href="/tickets/"
            onClick={(e) => {
              e.preventDefault();
              onOpenRegistration('conference');
            }}
          >
            Explore passes ↗
          </a>
        </div>
      </main>
    );
  }

  if (route === '/workshops/') {
    return (
      <main>
        <section className="inner-hero">
          <div>
            <h1>
              Less theory.
              <br />
              More trying.
            </h1>
            <p>
              Work through useful product questions with fellow practitioners. Explore the sessions,
              then choose a pass that includes workshops.
            </p>
            <a
              className="inner-button"
              href="/tickets/"
              onClick={(e) => {
                e.preventDefault();
                onOpenRegistration('workshops');
              }}
            >
              Find your pass ↗
            </a>
          </div>
          <img src={IMAGES.program['5668495']} alt="Product Room conference experience" />
        </section>

        <div className="workshop-list">
          {[
            {
              img: IMAGES.program['1181738'],
              meta: 'Day 02 · 10:00 · 75 MINUTES',
              title: 'Prioritise with a purpose',
              desc: 'Make product trade-offs visible and connect choices to the outcome you want to achieve.',
              bullets: ['Frame the decision', 'Compare real trade-offs', 'Explain your next step'],
            },
            {
              img: IMAGES.program['5668495'],
              meta: 'Day 02 · 11:30 · 75 MINUTES',
              title: 'From assumption to experiment',
              desc: 'Turn a product belief into a practical experiment that can teach your team something useful.',
              bullets: ['Identify the uncertainty', 'Choose a meaningful signal', 'Plan a small test'],
            },
            {
              img: IMAGES.program['6949934'],
              meta: 'Day 02 · 14:00 · 75 MINUTES',
              title: 'Useful AI, thoughtfully built',
              desc: 'Explore where AI can help customers and what you need to understand before building.',
              bullets: [
                'Start with a customer need',
                'Map limits and failure cases',
                'Define a useful first experience',
              ],
            },
          ].map((w) => (
            <article key={w.title} className="page-reveal visible">
              <img src={w.img} alt={w.title} loading="lazy" />
              <div>
                <span>{w.meta}</span>
                <h2>{w.title}</h2>
                <p>{w.desc}</p>
                <ul>
                  {w.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a
                  href="/tickets/"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenRegistration('workshops');
                  }}
                >
                  Explore workshop passes ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <section className="reading-section page-reveal visible">
          <h2>Before you join a workshop.</h2>
          <p>
            Bring a laptop or notebook, and a product question you are comfortable discussing. No
            specialist software is required. Sessions are designed for mixed experience levels, with
            time to understand the problem before starting an exercise.
          </p>
          <p>
            Workshop access is included in the Conference + Workshops pass. Room allocation and
            capacity details will appear with the confirmed programme.
          </p>
        </section>

        <div className="detail-end">
          <h2>Make room for a new perspective.</h2>
          <a
            className="inner-button"
            href="/tickets/"
            onClick={(e) => {
              e.preventDefault();
              onOpenRegistration('workshops');
            }}
          >
            Explore passes ↗
          </a>
        </div>
      </main>
    );
  }

  if (route === '/community/') {
    return (
      <main>
        <section className="detail-lead">
          <div>
            <span>THE COMMUNITY</span>
            <h1>
              A good place
              <br />
              to ask a question.
            </h1>
            <p>
              You do not need to arrive with a polished story. Share what you are figuring out,
              listen to a different experience and make a few useful connections.
            </p>
          </div>
          <img src={IMAGES.program['1181738']} alt="ROOM conference experience" />
        </section>

        <section className="editorial-detail page-reveal visible">
          <img
            src={IMAGES.program['26202153']}
            alt="Meet people beyond your usual circle."
            loading="lazy"
          />
          <div>
            <h2>Meet people beyond your usual circle.</h2>
            <p>
              A product manager might meet a researcher working on a similar question. A founder
              might hear how a larger team makes trade-offs. Those connections are part of the
              programme.
            </p>
            <ul>
              <li>Coffee and introductions before sessions</li>
              <li>Unhurried conversation breaks</li>
              <li>Small-group workshop discussions</li>
            </ul>
          </div>
        </section>

        <section className="reading-section page-reveal visible">
          <h2>Help make it a thoughtful room.</h2>
          <p>
            Introduce yourself. Ask before offering advice. Respect different backgrounds and levels
            of experience. Give others room to speak, and ask permission before sharing someone’s
            photo or story.
          </p>
          <p>
            If a conversation makes you uncomfortable, speak with the event team. Organiser contact
            and accessibility details will be published with confirmed venue information.
          </p>
        </section>

        <section className="editorial-detail reverse page-reveal visible">
          <img src={IMAGES.program['5668495']} alt="Keep the conversation useful." loading="lazy" />
          <div>
            <h2>Keep the conversation useful.</h2>
            <p>
              Come with one question you would like to work through. A specific question often makes
              a better introduction than a perfect pitch.
            </p>
            <ul>
              <li>What are you trying to learn?</li>
              <li>Which product decision feels difficult?</li>
              <li>What has your team tried already?</li>
            </ul>
          </div>
        </section>

        <div className="detail-end">
          <h2>Make room for a new perspective.</h2>
          <a
            className="inner-button"
            href="/tickets/"
            onClick={(e) => {
              e.preventDefault();
              onOpenRegistration('conference');
            }}
          >
            Explore passes ↗
          </a>
        </div>
      </main>
    );
  }

  if (route === '/tickets/') {
    return (
      <main>
        <section className="inner-hero">
          <div>
            <h1>
              Be in
              <br />
              the room.
            </h1>
            <p>
              Choose a virtual or in-person experience, with an option to add practical workshops.
              Explore what is included before making your selection.
            </p>
            <a
              className="inner-button"
              href="/tickets/"
              onClick={(e) => {
                e.preventDefault();
                onOpenRegistration('conference');
              }}
            >
              Find your pass ↗
            </a>
          </div>
          <img src={IMAGES.program['26202153']} alt="Product Room conference experience" />
        </section>

        <CTA onSelectPass={onOpenRegistration} alwaysVisible />
      </main>
    );
  }

  // '/venue/'
  return (
    <main>
      <section className="inner-hero">
        <div>
          <h1>
            Meet in
            <br />
            San Francisco.
          </h1>
          <p>
            September 16–17, 2027. Plan for two days of product conversations in a city shaped by
            bold ideas. The exact event venue is still to be announced.
          </p>
          <a
            className="inner-button"
            href="/tickets/"
            onClick={(e) => {
              e.preventDefault();
              onOpenRegistration('conference');
            }}
          >
            Find your pass ↗
          </a>
        </div>
        <img src={IMAGES.sanFrancisco} alt="Product Room conference experience" />
      </section>

      <div className="inner-cards">
        <article>
          <span>When</span>
          <h2>September 16–17, 2027</h2>
          <p>
            Programme times are in Pacific Daylight Time. Explore the schedule before planning your
            day.
          </p>
        </article>
        <article>
          <span>Where</span>
          <h2>San Francisco, California</h2>
          <p>
            The city is selected for this conference concept. Building, address and accessibility
            details will follow venue confirmation.
          </p>
        </article>
        <article>
          <span>Getting there</span>
          <h2>Plan your visit.</h2>
          <p>
            Use the city map to explore the area. Avoid booking non-refundable travel until event
            and venue details are confirmed.
          </p>
        </article>
      </div>

      <section className="inner-banner">
        <h2>Explore the setting.</h2>
        <a
          href="https://www.google.com/maps/search/?api=1&query=San+Francisco+California"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open city map ↗
        </a>
        <div className="mt-6">
          <button
            type="button"
            className="inner-button border-0"
            onClick={() => onNavigate('/schedule/')}
          >
            View conference schedule ↗
          </button>
        </div>
      </section>
    </main>
  );
}
