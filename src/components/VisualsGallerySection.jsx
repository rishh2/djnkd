import { useState } from 'react';
import { Download, Expand, ExternalLink, FolderOpen, X } from 'lucide-react';
import { DRIVE_LINKS, PERFORMANCE_GALLERY } from '../data/epkData';
import RevealOnScroll from './RevealOnScroll';

export default function VisualsGallerySection() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="visuals"
      style={{
        background: 'rgba(15, 16, 14, 0.58)',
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
              <span className="ed-kicker">03 — Performance &amp; Portrait Photography</span>
              <h2 className="ed-title" style={{ marginTop: '0.85rem' }}>
                VISUAL <span style={{ color: 'var(--accent-lime)' }}>ARCHIVE</span>
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start', maxWidth: '460px' }}>
              <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                Original artist portraits and live performance captures from DJ NKD’s official press
                kit, cleared for promoter flyers and editorial print.
              </p>
              <a
                href={DRIVE_LINKS.photos}
                target="_blank"
                rel="noreferrer"
                className="ed-btn ed-btn-primary"
                style={{ padding: '0.72rem 1.25rem', fontSize: '0.72rem' }}
              >
                <FolderOpen size={14} /> Open Full Photos Drive <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </RevealOnScroll>

        <div
          className="gallery-mosaic"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '1.5rem'
          }}
        >
          {PERFORMANCE_GALLERY.map((item, idx) => {
            // Top row: 3 editorial photo frames (span 4 each); Bottom row: 2 live video reels (span 6 each)
            const colSpan = idx < 3 ? 'span 4' : 'span 6';
            const height = idx < 3 ? '440px' : '420px';

            return (
              <div key={item.id} className="gallery-cell" style={{ gridColumn: colSpan }}>
                <RevealOnScroll delay={idx * 75}>
                  <figure style={{ margin: 0 }}>
                    <div
                      className="photo-frame"
                      onClick={() => setLightbox(item)}
                      style={{
                        height,
                        border: '1px solid var(--hairline-lime)',
                        cursor: 'pointer',
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)'
                      }}
                    >
                      {item.videoSrc ? (
                        <video
                          src={item.videoSrc}
                          poster={item.src}
                          autoPlay
                          loop
                          muted
                          playsInline
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block'
                          }}
                        />
                      ) : (
                        <img
                          src={item.src}
                          alt={item.title}
                          style={{ objectPosition: idx === 0 || idx === 2 ? 'center 20%' : 'center center' }}
                        />
                      )}

                      {item.videoSrc && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '14px',
                            left: '14px',
                            background: 'var(--accent-lime)',
                            color: '#0f100e',
                            padding: '0.28rem 0.6rem',
                            fontSize: '0.66rem',
                            fontWeight: 800,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            borderRadius: '3px'
                          }}
                        >
                          LIVE REEL · TAP FOR SOUND
                        </span>
                      )}

                      <button
                        type="button"
                        aria-label={`Inspect ${item.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightbox(item);
                        }}
                        style={{
                          position: 'absolute',
                          top: '14px',
                          right: '14px',
                          background: 'rgba(15, 16, 14, 0.85)',
                          border: '1px solid var(--hairline-lime)',
                          color: 'var(--accent-lime)',
                          padding: '0.45rem',
                          cursor: 'pointer'
                        }}
                      >
                        <Expand size={14} />
                      </button>
                    </div>

                    <figcaption
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '1rem',
                        marginTop: '0.85rem',
                        flexWrap: 'wrap'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#ffffff' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
                          {item.caption}
                        </div>
                      </div>

                      <a
                        href={item.videoSrc || item.src}
                        download
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'var(--accent-lime)',
                          textDecoration: 'none'
                        }}
                      >
                        <Download size={12} /> Download
                      </a>
                    </figcaption>
                  </figure>
                </RevealOnScroll>
              </div>
            );
          })}
        </div>
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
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
              maxWidth: '940px',
              width: '100%',
              background: 'var(--bg-surface)',
              border: '1px solid var(--hairline-lime)',
              padding: '1.25rem'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.85rem'
              }}
            >
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>{lightbox.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                  {lightbox.caption}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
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
            {lightbox.videoSrc ? (
              <video
                src={lightbox.videoSrc}
                poster={lightbox.src}
                controls
                autoPlay
                playsInline
                style={{ width: '100%', maxHeight: '72vh', display: 'block', background: '#0a0b09' }}
              />
            ) : (
              <img
                src={lightbox.src}
                alt={lightbox.title}
                style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', display: 'block' }}
              />
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 820px) {
          .gallery-mosaic { grid-template-columns: 1fr !important; }
          .gallery-cell { grid-column: span 1 !important; }
          .gallery-cell .photo-frame { height: 320px !important; }
        }
      `}</style>
    </section>
  );
}
