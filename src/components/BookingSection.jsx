import { useState } from 'react';
import {
  Download,
  ArrowUpRight,
  Instagram,
  Facebook,
  Youtube,
  Music2,
  Music,
  MessageCircle,
  Mail,
  Phone,
  Copy,
  Check,
  FolderOpen,
  Printer
} from 'lucide-react';
import { ARTIST_PROFILE, DRIVE_LINKS } from '../data/epkData';
import { downloadEpkDossier } from '../utils/epkDownload';
import RevealOnScroll from './RevealOnScroll';
import NkdLogo from './NkdLogo';

const SOCIAL_ICONS = {
  Instagram: Instagram,
  Facebook: Facebook,
  SoundCloud: Music2,
  YouTube: Youtube,
  Spotify: Music
};

export default function BookingSection() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    venue: '',
    date: '',
    format: '90–120 Min Club / Festival Set',
    message: ''
  });

  const copyEmail = () => {
    navigator.clipboard?.writeText(ARTIST_PROFILE.bookingEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const buildWhatsappInquiryUrl = () => {
    const greeting = [
      'Hello DJ NKD Team! I would like to book DJ NKD for an upcoming event.',
      form.name ? `Name/Agency: ${form.name}` : '',
      form.email ? `Email: ${form.email}` : '',
      form.venue ? `Venue/City: ${form.venue}` : '',
      form.date ? `Event Date: ${form.date}` : '',
      `Set Format: ${form.format}`,
      form.message ? `Details: ${form.message}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/917477081818?text=${encodeURIComponent(greeting)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const waUrl = buildWhatsappInquiryUrl();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section
      id="booking"
      style={{
        background: 'rgba(15, 16, 14, 0.85)',
        paddingBottom: '4rem'
      }}
    >
      <div className="epk-container">
        <RevealOnScroll>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
              gap: '3.5rem',
              paddingBottom: '4.5rem',
              borderBottom: '1px solid var(--hairline)'
            }}
          >
            {/* Left Booking Desk, Direct Email, WhatsApp Book Now & Socials */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2rem', minWidth: 0 }}>
              <div>
                <span className="ed-kicker">07 — Bookings &amp; Get In Touch</span>
                <h2 className="ed-title" style={{ marginTop: '0.85rem' }}>
                  BOOK <span style={{ color: 'var(--accent-lime)' }}>DJ NKD</span>
                </h2>
                <p
                  style={{
                    color: 'var(--ink-soft)',
                    marginTop: '1rem',
                    lineHeight: 1.78,
                    maxWidth: '460px'
                  }}
                >
                  Available for club nights, music festivals, campus events (Sunburn Campus / Vh1
                  Supersonic format), corporate events, and Audio-Video fusion residencies across
                  India and internationally.
                </p>

                {/* Primary Clickable Book Now (WhatsApp) & Social Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <a
                    href={ARTIST_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn ed-btn-primary"
                    style={{ padding: '0.82rem 1.35rem', fontSize: '0.74rem' }}
                  >
                    <MessageCircle size={15} /> Book Now on WhatsApp
                  </a>

                  <a
                    href="https://www.instagram.com/djnkd"
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn"
                    style={{ padding: '0.78rem 1.2rem', fontSize: '0.72rem' }}
                  >
                    <Instagram size={14} /> Follow on Instagram
                  </a>

                  <a
                    href="https://www.youtube.com/@djnkdindia"
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn"
                    style={{ padding: '0.78rem 1.2rem', fontSize: '0.72rem' }}
                  >
                    <Youtube size={14} /> Subscribe on YouTube
                  </a>

                  <a
                    href={ARTIST_PROFILE.spotifyProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn"
                    style={{ padding: '0.78rem 1.2rem', fontSize: '0.72rem' }}
                  >
                    <Music size={14} /> Follow on Spotify
                  </a>
                </div>
              </div>

              {/* Direct Contact Cards: Email & WhatsApp */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div
                  style={{
                    padding: '0.95rem 1.15rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--hairline-lime)',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    flexWrap: 'wrap'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-lime)' }}>
                      Official Booking Email
                    </div>
                    <a
                      href={`mailto:${ARTIST_PROFILE.bookingEmail}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#ffffff',
                        fontSize: '0.92rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        marginTop: '0.2rem'
                      }}
                    >
                      <Mail size={14} color="#c2f018" />
                      {ARTIST_PROFILE.bookingEmail}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={copyEmail}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.4rem 0.75rem',
                      background: 'rgba(194, 240, 24, 0.12)',
                      border: '1px solid var(--hairline-lime)',
                      color: 'var(--accent-lime)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    {copied ? 'COPIED' : 'COPY'}
                  </button>
                </div>

                <a
                  href={ARTIST_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: '0.95rem 1.15rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--hairline-lime)',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    textDecoration: 'none'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-lime)' }}>
                      WhatsApp Booking Desk
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.94rem', fontWeight: 600, marginTop: '0.2rem' }}>
                      <Phone size={14} color="#c2f018" />
                      {ARTIST_PROFILE.bookingPhone}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-lime)', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    Message <ArrowUpRight size={13} />
                  </span>
                </a>
              </div>

              {/* Official Social Directory */}
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)',
                    marginBottom: '0.75rem'
                  }}
                >
                  Official Social &amp; Music Profiles
                </div>

                <div>
                  {ARTIST_PROFILE.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.name] || ArrowUpRight;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.35rem 0.75rem',
                          padding: '0.85rem 0',
                          borderBottom: '1px solid var(--hairline)',
                          textDecoration: 'none',
                          color: '#ffffff',
                          transition: 'color 0.2s ease'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-lime)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.92rem' }}>
                          <Icon size={15} color="#c2f018" />
                          <span>{social.cta}</span>
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                          {social.handle}
                          <ArrowUpRight size={14} />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button type="button" onClick={downloadEpkDossier} className="ed-btn">
                  <Download size={14} />
                  Download Complete Press Kit
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="ed-btn ed-btn-subtle"
                >
                  <Printer size={14} color="#c2f018" />
                  Save EPK as PDF
                </button>

                <a
                  href={DRIVE_LINKS.allPressKit}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-btn ed-btn-primary"
                >
                  <FolderOpen size={14} />
                  All Press Kit (Google Drive)
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Right Booking Inquiry Form (Submits directly to WhatsApp + Email fallback) */}
            <div style={{ minWidth: 0 }}>
              {submitted ? (
                <div
                  style={{
                    padding: '2.5rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--accent-lime)',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.1rem'
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-lime)' }}>
                    WhatsApp Dispatch Ready
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.7rem', fontWeight: 800 }}>
                    Thank you, {form.name || 'Promoter'}.
                  </h3>
                  <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
                    Your booking message for <strong>{form.venue || 'your event'}</strong> ({form.format}) has
                    been prepared for WhatsApp (<strong>{ARTIST_PROFILE.bookingPhone}</strong>). You can also email us at{' '}
                    <a
                      href={`mailto:${ARTIST_PROFILE.bookingEmail}?subject=${encodeURIComponent(
                        `Booking Inquiry: ${form.venue || 'DJ NKD Live'}`
                      )}`}
                      style={{ color: 'var(--accent-lime)' }}
                    >
                      {ARTIST_PROFILE.bookingEmail}
                    </a>.
                  </p>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <a
                      href={buildWhatsappInquiryUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="ed-btn ed-btn-primary"
                    >
                      <MessageCircle size={14} /> Open WhatsApp Again
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="ed-btn ed-btn-subtle"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--hairline-lime)',
                    borderRadius: '4px',
                    padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.15rem'
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-lime)' }}>
                    Booking Inquiry Form (Instant WhatsApp)
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                    <input
                      required
                      type="text"
                      placeholder="Your Name / Agency"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                    <input
                      required
                      type="text"
                      placeholder="Venue / Festival / City"
                      value={form.venue}
                      onChange={(e) => setForm({ ...form, venue: e.target.value })}
                      style={inputStyle}
                    />
                    <input
                      type="text"
                      placeholder="Event Date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  <select
                    value={form.format}
                    onChange={(e) => setForm({ ...form, format: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="90–120 Min Club / Festival Set">90–120 Min Club / Festival Set</option>
                    <option value="Audio-Video Track Fusion Set">Audio-Video Track Fusion Set</option>
                    <option value="Campus / Corporate / Private Event">Campus / Corporate / Private Event</option>
                  </select>

                  <textarea
                    rows={4}
                    placeholder="Sound setup, hospitality, and event details..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />

                  <button type="submit" className="ed-btn ed-btn-primary" style={{ width: '100%' }}>
                    <MessageCircle size={15} />
                    Book Now via WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </RevealOnScroll>

        <footer
          style={{
            paddingTop: '2.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            fontSize: '0.76rem',
            color: 'var(--ink-soft)'
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1.25rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <NkdLogo height={20} />
              <span>Navin Kumar Dwivedi · Official Electronic Press Kit</span>
            </div>
            <span style={{ letterSpacing: '0.08em', color: 'var(--accent-lime)', overflowWrap: 'anywhere' }}>
              {ARTIST_PROFILE.bookingEmail} · {ARTIST_PROFILE.bookingPhone} · Bhopal, India
            </span>
          </div>

          <div
            style={{
              paddingTop: '0.9rem',
              borderTop: '1px solid var(--hairline)',
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center'
            }}
          >
            <a
              href="https://storezyy.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Designed by Storezyy - Visit storezyy.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.28rem 0.6rem 0.28rem 0.32rem',
                borderRadius: '6px',
                border: '1px solid rgba(194, 240, 24, 0.22)',
                background: 'rgba(255, 255, 255, 0.03)',
                color: '#ffffff',
                textDecoration: 'none',
                transition: 'border-color 0.2s ease, background 0.2s ease'
              }}
            >
              <img
                src="/images/storezyy-logo.jpg"
                alt="Storezyy"
                style={{
                  width: '22px',
                  height: '22px',
                  objectFit: 'contain',
                  borderRadius: '4px',
                  background: '#ffffff',
                  padding: '1.5px',
                  display: 'block'
                }}
              />
              <span style={{ fontSize: '0.65rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-soft)', whiteSpace: 'nowrap' }}>
                Designed by{' '}
                <strong style={{ color: 'var(--accent-lime)', fontWeight: 700 }}>Storezyy</strong>
              </span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.9rem 1rem',
  background: 'var(--bg-black)',
  border: '1px solid rgba(194, 240, 24, 0.25)',
  borderRadius: '4px',
  color: '#ffffff',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.88rem',
  outline: 'none'
};
