import { useState } from 'react';
import { Expand, ExternalLink, FolderOpen, X } from 'lucide-react';
import { DRIVE_LINKS, PRESS_CLIPPINGS } from '../data/epkData';
import RevealOnScroll from './RevealOnScroll';

export default function PressSection() {
  const [selectedClip, setSelectedClip] = useState(null);

  return (
    <section
      id="press"
      style={{
        background: 'rgba(15, 16, 14, 0.84)',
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
              marginBottom: '3.25rem'
            }}
          >
            <div>
              <span className="ed-kicker">05 — Press &amp; Media Releases</span>
              <h2 className="ed-title" style={{ marginTop: '0.85rem' }}>
                MEDIA <span style={{ color: 'var(--accent-lime)' }}>COVERAGE</span>
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start', maxWidth: '460px' }}>
              <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                Original print and broadcast features from Times of India, Radio Mirchi 98.3 FM,
                Bhopal Times, Dainik Bhaskar, and Club Mirchi All Stars.
              </p>
              <a
                href={DRIVE_LINKS.mediaCoverage}
                target="_blank"
                rel="noreferrer"
                className="ed-btn ed-btn-primary"
                style={{ padding: '0.72rem 1.25rem', fontSize: '0.72rem' }}
              >
                <FolderOpen size={14} /> Open Media Coverage Drive <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </RevealOnScroll>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '2rem'
          }}
        >
          {PRESS_CLIPPINGS.map((clip, idx) => (
            <RevealOnScroll key={clip.id} delay={idx * 70}>
              <article
                onClick={() => setSelectedClip(clip)}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  height: '100%'
                }}
              >
                <div
                  className="photo-frame"
                  style={{
                    aspectRatio: '4 / 3',
                    background: '#161814',
                    border: '1px solid var(--hairline-lime)'
                  }}
                >
                  <img
                    src={clip.src}
                    alt={clip.headline}
                    style={{ objectPosition: 'center top' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      background: 'rgba(15, 16, 14, 0.88)',
                      border: '1px solid var(--hairline-lime)',
                      color: 'var(--accent-lime)',
                      padding: '0.4rem',
                      display: 'inline-flex'
                    }}
                  >
                    <Expand size={13} />
                  </span>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-lime)'
                    }}
                  >
                    {clip.outlet}
                  </div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: '1.22rem',
                      fontWeight: 700,
                      lineHeight: 1.25,
                      marginTop: '0.35rem',
                      color: '#ffffff'
                    }}
                  >
                    {clip.headline}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--ink-soft)',
                      marginTop: '0.45rem',
                      lineHeight: 1.65
                    }}
                  >
                    {clip.summary}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {selectedClip && (
        <div
          onClick={() => setSelectedClip(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(10, 11, 9, 0.94)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '860px',
              width: '100%',
              background: 'var(--bg-surface)',
              color: '#ffffff',
              padding: '1.35rem',
              border: '1px solid var(--hairline-lime)'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.9rem'
              }}
            >
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-lime)' }}>
                  {selectedClip.outlet}
                </div>
                <div className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {selectedClip.headline}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClip(null)}
                aria-label="Close press clipping"
                style={{
                  background: 'transparent',
                  border: '1px solid var(--hairline-lime)',
                  color: 'var(--accent-lime)',
                  padding: '0.4rem',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>
            <img
              src={selectedClip.src}
              alt={selectedClip.headline}
              style={{
                width: '100%',
                maxHeight: '72vh',
                objectFit: 'contain',
                display: 'block',
                background: '#0a0b09'
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
