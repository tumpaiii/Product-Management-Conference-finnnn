import React from 'react';
import { FAQ_ITEMS } from '@/components/conference';
import { Accordion } from './ui/Accordion';

export function FAQ() {
  return (
    <section id="faq" className="faq-section section-pad">
      <div className="section-intro">
        <h2>
          Frequently
          <br />
          asked questions.
        </h2>
        <p>A few things to know before you step into the room.</p>
      </div>
      <Accordion items={FAQ_ITEMS} />
    </section>
  );
}
