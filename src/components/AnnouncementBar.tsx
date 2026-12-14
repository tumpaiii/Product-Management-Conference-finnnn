import React from 'react';

interface AnnouncementBarProps {
  onSkipIntro: () => void;
}

export function AnnouncementBar({ onSkipIntro }: AnnouncementBarProps) {
  return (
    <button
      type="button"
      className="click-intro"
      aria-label="Skip introduction"
      onClick={onSkipIntro}
    >
      <span className="intro-small">PRODUCT ROOM / 2027</span>
      <span className="moving-title">
        BETTER PRODUCTS START HERE. BETTER PRODUCTS START HERE.
      </span>
    </button>
  );
}
