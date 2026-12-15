import { useState } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { DRIVE_LINKS, TECH_RIDER } from '../data/epkData';
import RevealOnScroll from './RevealOnScroll';

const TABS = [
  { key: 'booth', label: 'Technical Rider' },
  { key: 'duration', label: 'Set Duration' },
  { key: 'hospitality', label: 'Hospitality' },
  { key: 'payment', label: 'Payment & Cancellation' }
];

export default function TechRiderSection() {
  const [activeTab, setActiveTab] = useState('booth');
  const current = TECH_RIDER[activeTab];

  return (
    <section
      id="rider"
      style={{
        background: 'rgba(20, 22, 18, 0.9)',
        borderBottom: '1px solid var(--hairline)'
      }}
    >
      <div className="epk-container">
        <RevealOnScroll>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1.5rem',
              marginBottom: '3rem'
            }}
          >
            <div>
              <span className="ed-kicker">06 — Technical Rider &amp; Booking Terms</span>
              <h2 className="ed-title" style={{ marginTop: '0.85rem' }}>
                RIDER &amp; <span style={{ color: 'var(--accent-lime)' }}>HOSPITALITY</span>
              </h2>
            </div>

            <a
              href={DRIVE_LINKS.rider}
              target="_blank"
              rel="noreferrer"
              className="ed-btn ed-btn-primary"
              style={{ padding: '0.75rem 1.3rem', fontSize: '0.72rem' }}
            >
              <FileText size={14} /> Open Rider &amp; Tech Docs (Drive) <ExternalLink size={12} />
            </a>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: '3rem',
              alignItems: 'start'
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem 1.35rem',
                  borderBottom: '1px solid var(--hairline)',
                  paddingBottom: '1rem',
                  marginBottom: '1.75rem'
                }}
              >
                {TABS.map(({ key, label }) => {
                  const active = activeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTab(key)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        borderBottom: active ? '2px solid var(--accent-lime)' : '2px solid transparent',
                        padding: '0.35rem 0',
                        fontSize: '0.76rem',
                        fontWeight: active ? 700 : 500,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: active ? 'var(--accent-lime)' : 'var(--ink-soft)',
                        cursor: 'pointer',
                        transition: 'color 0.2s ease'
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
                  {current.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                  {current.subtitle}
                </p>
              </div>

              <div>
                {current.items.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: '1rem 0',
                      borderBottom: '1px solid var(--hairline)'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-lime)',
                        marginBottom: '0.3rem'
                      }}
                    >
                      {item.label}
                    </div>
                    <div style={{ fontSize: '0.96rem', color: '#ffffff', lineHeight: 1.6 }}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'var(--bg-black)',
                border: '1px solid var(--hairline-lime)',
                padding: 'clamp(1.25rem, 3vw, 2rem)',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                minWidth: 0
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)',
                    marginBottom: '0.35rem'
                  }}
                >
                  Stage Plot Schematic (Top-Down)
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                  Standard 90–120 minute setup with linked Pioneer DJ CDJs, 4-channel club mixer,
                  stereo monitors, and optional LED audio-video feed.
                </p>
              </div>

              <svg
                viewBox="0 0 540 310"
                style={{
                  width: '100%',
                  height: 'auto',
                  border: '1px solid var(--hairline)',
                  background: '#0a0b09'
                }}
              >
                <text x="270" y="28" textAnchor="middle" fill="#b6bbb0" fontFamily="sans-serif" fontSize="10" letterSpacing="3">
                  AUDIENCE / MAIN SOUND SYSTEM / STAGE LIGHTING
                </text>
                <line x1="36" y1="42" x2="504" y2="42" stroke="#c2f018" strokeOpacity="0.45" strokeDasharray="4 5" />

                <rect x="38" y="88" width="54" height="72" fill="#161814" stroke="#ffffff" strokeWidth="1" />
                <text x="65" y="128" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="9">MON L</text>

                <rect x="448" y="88" width="54" height="72" fill="#161814" stroke="#ffffff" strokeWidth="1" />
                <text x="475" y="128" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="9">MON R</text>

                <rect x="116" y="96" width="308" height="104" fill="#161814" stroke="#c2f018" strokeWidth="1.4" />

                <rect x="132" y="114" width="56" height="58" fill="#0f100e" stroke="#ffffff" strokeWidth="1" />
                <circle cx="160" cy="143" r="15" fill="none" stroke="#c2f018" strokeWidth="1.2" />
                <text x="160" y="185" textAnchor="middle" fill="#b6bbb0" fontFamily="monospace" fontSize="8">CDJ L</text>

                <rect x="202" y="110" width="76" height="66" fill="#0f100e" stroke="#c2f018" strokeWidth="1.4" />
                <text x="240" y="146" textAnchor="middle" fill="#c2f018" fontFamily="monospace" fontSize="9">DJM MIXER</text>

                <rect x="292" y="114" width="56" height="58" fill="#0f100e" stroke="#ffffff" strokeWidth="1" />
                <circle cx="320" cy="143" r="15" fill="none" stroke="#c2f018" strokeWidth="1.2" />
                <text x="320" y="185" textAnchor="middle" fill="#b6bbb0" fontFamily="monospace" fontSize="8">CDJ R</text>

                <rect x="358" y="114" width="52" height="58" fill="#0f100e" stroke="#ffffff" strokeWidth="1" />
                <text x="384" y="146" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="8">AV OUT</text>

                <circle cx="240" cy="240" r="21" fill="#161814" stroke="#c2f018" strokeWidth="1.4" />
                <text x="240" y="244" textAnchor="middle" fill="#ffffff" fontFamily="sans-serif" fontSize="9" fontWeight="700">NKD</text>

                <text x="270" y="290" textAnchor="middle" fill="#b6bbb0" fontFamily="monospace" fontSize="9">
                  50% ADVANCE CONFIRMATION · 50% PRIOR TO VENUE · NON-REFUNDABLE
                </text>
              </svg>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
