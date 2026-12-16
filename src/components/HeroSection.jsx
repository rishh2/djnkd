import {
  Download,
  Youtube,
  Music,
  Instagram,
  Facebook,
  Music2,
  MessageCircle,
  Mail
} from 'lucide-react';
import { ARTIST_PROFILE } from '../data/epkData';
import { downloadEpkDossier } from '../utils/epkDownload';
import NkdLogo from './NkdLogo';

const RAIL_SOCIALS = [
  { name: 'WhatsApp Book Now', url: ARTIST_PROFILE.whatsappUrl, icon: MessageCircle },
  { name: 'Instagram', url: 'https://www.instagram.com/djnkd', icon: Instagram },
  { name: 'Spotify', url: ARTIST_PROFILE.spotifyProfileUrl, icon: Music },
  { name: 'YouTube', url: 'https://www.youtube.com/@djnkdindia', icon: Youtube },
  { name: 'SoundCloud', url: 'https://soundcloud.com/djnkd', icon: Music2 },
  { name: 'Facebook', url: 'https://m.facebook.com/1232071310177015/', icon: Facebook }
];

export default function HeroSection() {
  return (
    <section
      id="top"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: '5.5rem',
        paddingBottom: '0',
        background: `
          radial-gradient(circle at 68% 22%, rgba(34, 52, 168, 0.28) 0%, transparent 48%),
          radial-gradient(circle at 22% 28%, rgba(255, 253, 1, 0.16) 0%, transparent 44%),
          rgba(15, 16, 14, 0.45)
        `,
        borderBottom: '1px solid var(--hairline)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        className="epk-container hero-grid"
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'center',
          paddingTop: '1.5rem',
          paddingBottom: '3.5rem',
          paddingRight: 'clamp(1.25rem, 6vw, 5.5rem)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <NkdLogo height={48} />
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--ink-soft)'
              }}
            >
              Music Press Kit
            </span>
          </div>

          <div>
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(3.6rem, 7.6vw, 6.4rem)',
                fontWeight: 800,
                lineHeight: 0.94,
                letterSpacing: '-0.035em',
                textTransform: 'uppercase',
                color: 'var(--accent-lime)'
              }}
            >
              NKD
              <span
                style={{
                  display: 'block',
                  marginTop: '0.28rem',
                  fontSize: 'clamp(2.05rem, 4.1vw, 3.6rem)',
                  lineHeight: 1.02,
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                  whiteSpace: 'nowrap'
                }}
              >
                OFFICIAL EPK
              </span>
            </h1>
          </div>

          <div className="pill-badge">
            {ARTIST_PROFILE.fullName} · {ARTIST_PROFILE.roleLine} · {ARTIST_PROFILE.locationLine}
          </div>

          <p
            style={{
              fontSize: '1.03rem',
              color: 'var(--ink-soft)',
              maxWidth: '540px',
              lineHeight: 1.75
            }}
          >
            {ARTIST_PROFILE.shortBio}
          </p>

          {/* Primary Action Buttons: Book Now + Instagram (replacing Stop Audio) + Spotify + YouTube + EPK */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.35rem' }}>
            <a
              href={ARTIST_PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="ed-btn ed-btn-primary"
            >
              <MessageCircle size={15} />
              Book Now
            </a>

            <a
              href="https://www.instagram.com/djnkd"
              target="_blank"
              rel="noreferrer"
              className="ed-btn"
            >
              <Instagram size={15} color="#fffd01" />
              Instagram
            </a>

            <a
              href={ARTIST_PROFILE.spotifyProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="ed-btn ed-btn-subtle"
            >
              <Music size={14} color="#fffd01" />
              Follow on Spotify
            </a>

            <a
              href="https://www.youtube.com/@djnkdindia"
              target="_blank"
              rel="noreferrer"
              className="ed-btn ed-btn-subtle"
            >
              <Youtube size={15} color="#fffd01" />
              Subscribe on YouTube
            </a>

            <button type="button" onClick={downloadEpkDossier} className="ed-btn ed-btn-subtle">
              <Download size={14} />
              Download EPK
            </button>
          </div>

          {/* Direct Booking Email & Phone Line */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              alignItems: 'center',
              fontSize: '0.82rem',
              color: 'var(--ink-soft)'
            }}
          >
            <a
              href={`mailto:${ARTIST_PROFILE.bookingEmail}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                color: 'var(--accent-lime)',
                textDecoration: 'none',
                fontWeight: 600
              }}
            >
              <Mail size={14} />
              {ARTIST_PROFILE.bookingEmail}
            </a>
            <a
              href={ARTIST_PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 600
              }}
            >
              <MessageCircle size={14} color="#fffd01" />
              {ARTIST_PROFILE.bookingPhone} (WhatsApp)
            </a>
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'flex-end',
            paddingBottom: '2.25rem',
            minWidth: 0
          }}
        >
          <div
            className="photo-frame"
            style={{
              width: '86%',
              aspectRatio: '3 / 3.9',
              border: '3px solid var(--accent-lime)',
              boxShadow: '0 0 34px rgba(255, 253, 1, 0.36), 0 24px 60px rgba(0, 0, 0, 0.72)'
            }}
          >
            <img
              src="/images/nkd-hero-portrait.jpg"
              alt="NKD — Official Studio Press Portrait"
              style={{
                objectPosition: 'center top'
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, transparent 70%, rgba(15,16,14,0.65) 100%)',
                pointerEvents: 'none'
              }}
            />
          </div>

          <div
            className="photo-frame"
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              width: '50%',
              aspectRatio: '1 / 1',
              border: '3px solid var(--accent-lime)',
              boxShadow: '0 0 28px rgba(255, 253, 1, 0.45), 0 22px 52px rgba(0, 0, 0, 0.8)'
            }}
          >
            <img
              src="/images/nkd-hero-small.jpg"
              alt="NKD — Studio Session Portrait"
              style={{
                objectPosition: 'center 18%'
              }}
            />
          </div>
        </div>
      </div>

      {/* Signature Acid-Lime Right Vertical Rail */}
      <aside
        className="hide-mobile"
        aria-label="Quick social links"
        style={{
          position: 'absolute',
          top: '50%',
          right: 0,
          bottom: 0,
          width: '68px',
          background: 'var(--accent-lime)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.35rem 0 1.65rem',
          zIndex: 15
        }}
      >
        <a
          href="#bio"
          style={{
            background: '#1c1f19',
            color: '#ffffff',
            fontSize: '0.68rem',
            fontWeight: 700,
            padding: '0.35rem 0.6rem',
            borderRadius: '4px',
            textDecoration: 'none',
            letterSpacing: '0.06em'
          }}
        >
          Next
        </a>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {RAIL_SOCIALS.map(({ name, url, icon: Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              title={name}
              aria-label={name}
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                background: '#ffffff',
                color: '#0f100e',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.12)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </aside>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            padding-right: clamp(1rem, 4vw, 3.5rem) !important;
            padding-bottom: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
