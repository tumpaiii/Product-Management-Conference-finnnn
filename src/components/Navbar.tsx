import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { type PageRoute, type PassKey } from '@/components/conference';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenRegistration: (pass?: PassKey) => void;
}

export function RoomLogoMark() {
  return (
    <>
      <svg className="room-symbol" viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M6 34V6h28v28H22V18H6"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        <path d="M6 18l16-7v23L6 28Z" fill="currentColor" />
      </svg>
      <span className="room-name">
        R<span>O</span>OM
      </span>
    </>
  );
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Lineup', route: '/lineup/' },
  { label: 'Schedule', route: '/schedule/' },
  { label: 'About', route: '/about/' },
  { label: 'Workshops', route: '/workshops/' },
  { label: 'Community', route: '/community/' },
];

export function Navbar({ currentRoute, onNavigate, onOpenRegistration }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const threshold = Math.max(460, window.innerHeight * 0.62);
      const next = window.scrollY > threshold;
      setScrolledPastHero((prev) => (prev === next ? prev : next));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(route);
  };

  const handleTicketClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    onOpenRegistration('conference');
  };

  const isElevated = currentRoute !== '/' || scrolledPastHero;

  return (
    <header className={['site-header', isElevated ? 'is-elevated' : ''].filter(Boolean).join(' ')}>
      <a
        className="brand"
        href="/"
        aria-label="Product Room home"
        onClick={(e) => handleLinkClick(e, '/')}
      >
        <RoomLogoMark />
      </a>

      <nav aria-label="Conference navigation" className={menuOpen ? 'open' : undefined}>
        {NAV_LINKS.map((item) => (
          <a
            key={item.route}
            className="nav-item whitespace-nowrap shrink-0"
            href={item.route}
            aria-current={currentRoute === item.route ? 'page' : undefined}
            onClick={(e) => handleLinkClick(e, item.route)}
          >
            {item.label}
          </a>
        ))}
        <a
          className="nav-item ticket mobile-drawer-ticket whitespace-nowrap shrink-0"
          href="/tickets/"
          aria-current={currentRoute === '/tickets/' ? 'page' : undefined}
          onClick={handleTicketClick}
        >
          Get tickets
        </a>
      </nav>

      <div className="header-actions">
        <a
          className="header-cta whitespace-nowrap shrink-0"
          href="/tickets/"
          aria-current={currentRoute === '/tickets/' ? 'page' : undefined}
          onClick={handleTicketClick}
        >
          Get tickets
        </a>

        <button
          type="button"
          className="mobile-menu"
          aria-label={menuOpen ? 'Close conference menu' : 'Open conference menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
        </button>
      </div>
    </header>
  );
}
