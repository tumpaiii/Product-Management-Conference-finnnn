import React, { useState } from 'react';

export interface AccordionItemData {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <details
            key={item.question}
            className="faq-item"
            open={isOpen}
            onToggle={(e) => {
              const target = e.currentTarget;
              if (target.open) {
                setOpenIndex(idx);
              } else if (openIndex === idx) {
                setOpenIndex(null);
              }
            }}
          >
            <summary>
              {item.question}
              <span aria-hidden="true">+</span>
            </summary>
            <div>
              <p>{item.answer}</p>
            </div>
          </details>
        );
      })}
    </div>
  );
}
