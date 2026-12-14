import React from 'react';
import { type PageRoute, type PolicyKey } from '@/components/conference';
import { RoomLogoMark } from './Navbar';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer id="footer" className="conference-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="/" aria-label="Room home" onClick={(e) => handleNav(e, '/')}>
            <RoomLogoMark />
          </a>
          <p>
            A new perspective on product.
            <br />
            September 16–17, 2027 · San Francisco.
          </p>
        </div>

        <div>
          <h3>Conference</h3>
          <a href="/about/" onClick={(e) => handleNav(e, '/about/')}>
            About
          </a>
          <a href="/lineup/" onClick={(e) => handleNav(e, '/lineup/')}>
            Speakers
          </a>
          <a href="/schedule/" onClick={(e) => handleNav(e, '/schedule/')}>
            Agenda
          </a>
        </div>

        <div>
          <h3>Join us</h3>
          <a href="/tickets/" onClick={(e) => handleNav(e, '/tickets/')}>
            Tickets
          </a>
          <a href="/workshops/" onClick={(e) => handleNav(e, '/workshops/')}>
            Workshops
          </a>
          <a href="/#faq" onClick={(e) => handleNav(e, '/', '#faq')}>
            FAQs
          </a>
        </div>

        <div>
          <h3>Stay curious</h3>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
          <button type="button" onClick={() => onOpenPolicy('contact')}>
            Contact
          </button>
        </div>
      </div>

      <div className="footer-legal">
        <span>© 2027 Product Room</span>
        <div>
          <button type="button" onClick={() => onOpenPolicy('privacy')}>
            Privacy
          </button>
          <button type="button" onClick={() => onOpenPolicy('terms')}>
            Terms
          </button>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        ROOM
      </div>
    </footer>
  );
}
