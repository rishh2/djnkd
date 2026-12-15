import { useEffect, useRef, useState } from 'react';
import { ARTIST_PROFILE, PLAYED_ALONGSIDE } from '../data/epkData';
import RevealOnScroll from './RevealOnScroll';

function MetricCounter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1100;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function BioTelemetrySection() {
  return (
    <section
      id="bio"
      style={{
        background:
          'linear-gradient(155deg, rgba(25, 32, 16, 0.94) 0%, rgba(18, 22, 16, 0.94) 52%, rgba(15, 16, 14, 0.96) 100%)',
        borderBottom: '1px solid var(--hairline)'
      }}
    >
      <div className="epk-container">
        {/* Clean Non-Overlapping Biography Header */}
        <RevealOnScroll>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
              paddingBottom: '3rem',
              borderBottom: '1px solid var(--hairline)'
            }}
          >
            <div>
              <span className="ed-kicker">01 — About &amp; Biography</span>
              <h2 className="ed-title" style={{ marginTop: '0.85rem', lineHeight: 1.05 }}>
                TEN YEARS OF{' '}
                <span style={{ color: 'var(--accent-lime)' }}>DANCEFLOOR CRAFT</span>
              </h2>
            </div>

            <div
              style={{
                borderLeft: '3px solid var(--accent-lime)',
                paddingLeft: '1.35rem',
                maxWidth: '820px'
              }}
            >
              <p
                style={{
                  fontSize: 'clamp(1.02rem, 1.5vw, 1.2rem)',
                  lineHeight: 1.75,
                  color: '#ffffff',
                  margin: 0
                }}
              >
                “Bridging underground House energy, high-impact EDM, and India’s biggest Bollywood
                dancefloor anthems — heard live across 1,000+ shows and Radio Mirchi 98.3 FM.”
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Bold Acid-Lime & Matte-Black Metrics Strip */}
        <RevealOnScroll delay={80}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '1.25rem',
              padding: '2.75rem 0',
              borderBottom: '1px solid var(--hairline)'
            }}
          >
            {ARTIST_PROFILE.metrics.map((m, idx) => {
              const isLimeCard = idx === 0 || idx === 2;
              return (
                <div
                  key={m.label}
                  style={{
                    padding: '1.65rem',
                    background: isLimeCard ? 'var(--accent-lime)' : 'var(--bg-elevated)',
                    color: isLimeCard ? 'var(--ink-on-lime)' : 'var(--ink-white)',
                    border: isLimeCard ? 'none' : '1px solid var(--hairline-lime)',
                    borderRadius: '4px'
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: 'clamp(2.3rem, 4.2vw, 3.2rem)',
                      fontWeight: 800,
                      lineHeight: 1,
                      color: isLimeCard ? '#0f100e' : 'var(--accent-lime)'
                    }}
                  >
                    <MetricCounter value={m.value} suffix={m.suffix} />
                  </div>
                  <div
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: isLimeCard ? '#1c1f19' : 'var(--ink-soft)',
                      marginTop: '0.65rem'
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Biography + Portrait + Supported By + Labels */}
        <RevealOnScroll delay={120}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '2.5rem',
              padding: '3.25rem 0',
              borderBottom: '1px solid var(--hairline)',
              alignItems: 'stretch'
            }}
          >
            <div
              className="photo-frame"
              style={{
                minHeight: '380px',
                border: '1px solid var(--hairline-lime)',
                borderRadius: '4px',
                background: '#0a0b09'
              }}
            >
              <img
                src="/images/nkd-bio-bw.jpg"
                alt="DJ NKD — Navin Kumar Dwivedi"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center center',
                  filter: 'grayscale(100%) contrast(1.16) brightness(0.96)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '16px',
                  bottom: '16px',
                  background: 'var(--accent-lime)',
                  color: '#0f100e',
                  padding: '0.4rem 0.85rem',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase'
                }}
              >
                {ARTIST_PROFILE.fullName} · Bhopal
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '1.25rem',
                padding: 'clamp(1.25rem, 3vw, 2rem)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--hairline)',
                borderRadius: '4px',
                minWidth: 0
              }}
            >
              <h3
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-lime)'
                }}
              >
                Biography &amp; Career Highlights
              </h3>
              {ARTIST_PROFILE.longBio.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: '1rem',
                    lineHeight: 1.8,
                    color: i === 0 ? '#ffffff' : 'var(--ink-soft)'
                  }}
                >
                  {p}
                </p>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem', minWidth: 0 }}>
              <div
                style={{
                  padding: 'clamp(1.25rem, 3vw, 1.65rem)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--hairline)',
                  borderRadius: '4px'
                }}
              >
                <h3
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)',
                    marginBottom: '0.85rem'
                  }}
                >
                  Festival &amp; Broadcast Milestones
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {ARTIST_PROFILE.festivals.map((f) => (
                    <li
                      key={f}
                      style={{
                        paddingBottom: '0.55rem',
                        borderBottom: '1px solid var(--hairline)',
                        fontSize: '0.94rem',
                        fontWeight: 600,
                        color: '#ffffff'
                      }}
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: '1rem' }}>
                <div
                  style={{
                    padding: '1.25rem',
                    background: 'rgba(194, 240, 24, 0.1)',
                    border: '1px solid var(--hairline-lime)',
                    borderRadius: '4px'
                  }}
                >
                  <h4
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-lime)',
                      marginBottom: '0.45rem'
                    }}
                  >
                    Supported By
                  </h4>
                  <p style={{ fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.65 }}>
                    {ARTIST_PROFILE.supportedBy.join(' · ')}
                  </p>
                </div>

                <div
                  style={{
                    padding: '1.25rem',
                    background: 'rgba(194, 240, 24, 0.1)',
                    border: '1px solid var(--hairline-lime)',
                    borderRadius: '4px'
                  }}
                >
                  <h4
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-lime)',
                      marginBottom: '0.45rem'
                    }}
                  >
                    Record Labels
                  </h4>
                  <p style={{ fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.65 }}>
                    {ARTIST_PROFILE.labels.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={160}>
          <div style={{ paddingTop: '3rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.65rem'
              }}
            >
              <h3
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-lime)'
                }}
              >
                Played Alongside — Shared Stages With ({PLAYED_ALONGSIDE.length} Artists)
              </h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
                And many more across India
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                gap: '0.6rem 1.1rem',
                lineHeight: 1.6
              }}
            >
              {PLAYED_ALONGSIDE.map((artist, idx) => (
                <span key={artist} style={{ display: 'inline-flex', alignItems: 'baseline', gap: '1.1rem' }}>
                  <span
                    className={idx % 2 === 1 ? 'font-serif' : ''}
                    style={{
                      fontSize: idx % 2 === 1 ? '1.35rem' : '0.92rem',
                      fontStyle: idx % 2 === 1 ? 'italic' : 'normal',
                      fontWeight: 700,
                      letterSpacing: idx % 2 === 1 ? '0' : '0.06em',
                      textTransform: idx % 2 === 1 ? 'none' : 'uppercase',
                      color: idx % 3 === 0 ? 'var(--accent-lime)' : '#ffffff'
                    }}
                  >
                    {artist}
                  </span>
                  {idx < PLAYED_ALONGSIDE.length - 1 && (
                    <span style={{ color: 'var(--accent-lime)', fontSize: '0.72rem' }}>/</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

    </section>
  );
}
