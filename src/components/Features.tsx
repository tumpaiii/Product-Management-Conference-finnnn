import { EXPERIENCE_CARDS, TOPIC_CARDS } from '@/components/conference';

export interface ExpandedGalleryItem {
  kicker: string;
  title: string;
  description: string;
  image: string;
  list: string[];
}

interface FeaturesProps {
  onExpand: (item: ExpandedGalleryItem) => void;
}

export function Features({ onExpand }: FeaturesProps) {
  const handleTrackClick = (card: (typeof TOPIC_CARDS)[number]) => {
    onExpand({
      kicker: card.kicker.replace('ROOM / ', ''),
      title: card.title,
      description: card.description,
      image: card.image,
      list: [
        'Fresh perspectives from product practitioners',
        'Relevant discussions across the two-day programme',
        'Ideas to bring back to your team',
      ],
    });
  };

  const handleExperienceClick = (card: (typeof EXPERIENCE_CARDS)[number]) => {
    onExpand({
      kicker: card.small,
      title: card.title,
      description: card.description,
      image: card.image,
      list: card.bullets,
    });
  };

  return (
    <>
      <section id="topics" className="topics-section section-pad">
        <div className="section-intro">
          <h2>
            Big questions.
            <br />
            Different tracks.
          </h2>
          <p>
            Explore the conversations shaping the next chapter of product. Select a card to take a
            closer look.
          </p>
        </div>

        <div className="topics-stack" aria-label="Topics and tracks">
          {TOPIC_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className="track-stack-card"
              onClick={() => handleTrackClick(card)}
            >
              <img src={card.image} alt={card.alt} loading="lazy" />
              <div className="track-stack-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="stack-card-action">Explore the track</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section id="experience" className="experience-section section-pad">
        <div className="experience-split">
          <div className="section-intro experience-intro">
            <h2><span>More than a seat.</span><span>A different experience.</span></h2>
            <p>
              Learn something useful, try something new and meet people worth continuing the
              conversation with.
            </p>
          </div>

          <div className="experience-stack" aria-label="Conference experience">
            {EXPERIENCE_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                className="experience-stack-card"
                onClick={() => handleExperienceClick(card)}
              >
                <img src={card.image} alt={card.alt} loading="lazy" />
                <div className="experience-stack-copy">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="stack-card-action">Discover</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
