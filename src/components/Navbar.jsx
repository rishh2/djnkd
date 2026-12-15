import { useEffect, useState } from 'react';
import { Download, Instagram, Menu, X } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/epkData';
import { downloadEpkDossier } from '../utils/epkDownload';
import NkdLogo from './NkdLogo';

const NAV_LINKS = [
  { label: 'About', href: '#bio' },
  { label: 'Music', href: '#audio' },
  { label: 'Gallery', href: '#visuals' },
  { label: 'Venues', href: '#tour' },
  { label: 'Press', href: '#press' },
  { label: 'Rider', href: '#rider' },
  { label: 'Booking', href: '#booking' }
];

const HOTLINE_TEXT = 'DJ NKD · BHOPAL, INDIA · BOOKINGS OPEN';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '0.65rem 0' : '0.95rem 0',
        background: scrolled ? 'rgba(15, 16, 14, 0.94)' : 'rgba(15, 16, 14, 0.72)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--hairline)',
        transition: 'all 0.3s ease'
      }}
    >
      <div
        className="epk-container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem'
        }}
      >
        <a
          href="#top"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
            flexShrink: 0
          }}
        >
          <NkdLogo height={22} />
        </a>

        {/* Moving Hotline Strip in Top Bar (sits cleanly beside the 3-line menu on mobile & alongside nav on desktop) */}
        <a
          href={ARTIST_PROFILE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="DJ NKD Bhopal India Bookings Open"
          className="hotline-pill"
          style={{
            flex: '1 1 auto',
            minWidth: 0,
            maxWidth: '340px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.32rem 0.65rem',
            background: 'rgba(194, 240, 24, 0.1)',
            border: '1px solid var(--hairline-lime)',
            borderRadius: '999px',
            textDecoration: 'none'
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: 'var(--accent-lime)',
              flexShrink: 0
            }}
          />
          <div style={{ overflow: 'hidden', flex: 1, minWidth: 0 }}>
            <div className="hotline-track">
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)',
                    whiteSpace: 'nowrap',
                    paddingRight: '2rem'
                  }}
                >
                  {HOTLINE_TEXT}
                </span>
              ))}
            </div>
          </div>
        </a>

        <nav
          className="hide-mobile"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.3rem'
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontSize: '0.71rem',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--ink-soft)',
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-lime)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-soft)')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
          <a
            href="https://www.instagram.com/djnkd"
            target="_blank"
            rel="noreferrer"
            className="ed-btn ed-btn-primary hide-mobile"
            style={{ padding: '0.48rem 0.9rem', fontSize: '0.68rem' }}
          >
            <Instagram size={13} />
            Instagram
          </a>

          <button
            type="button"
            onClick={downloadEpkDossier}
            className="ed-btn hide-mobile"
            style={{ padding: '0.48rem 0.85rem', fontSize: '0.68rem' }}
          >
            <Download size={13} />
            EPK
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="mobile-menu-btn"
            style={{
              display: 'none',
              background: 'transparent',
              border: '1px solid var(--hairline-lime)',
              color: 'var(--accent-lime)',
              padding: '0.42rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            background: 'rgba(15, 16, 14, 0.98)',
            borderBottom: '1px solid var(--hairline)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                color: 'var(--ink-white)',
                textDecoration: 'none',
                fontSize: '0.88rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase'
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/djnkd"
            target="_blank"
            rel="noreferrer"
            className="ed-btn ed-btn-primary"
          >
            <Instagram size={14} /> Follow on Instagram
          </a>
          <button type="button" onClick={downloadEpkDossier} className="ed-btn">
            <Download size={14} /> Download EPK
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .mobile-menu-btn { display: inline-flex !important; }
          .hide-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
