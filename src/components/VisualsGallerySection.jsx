import { useEffect, useRef, useState } from 'react';
import { Download, Expand, ExternalLink, FolderOpen, X } from 'lucide-react';
import { DRIVE_LINKS, PERFORMANCE_GALLERY } from '../data/epkData';
import RevealOnScroll from './RevealOnScroll';

function GalleryVideo({ src, poster }) {
  const ref = useRef(null);
  const inViewRef = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    const tryPlay = () => {
      if (inViewRef.current && v.paused) {
        v.play().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          tryPlay();
        } else if (!v.paused) {
          v.pause();
        }
      },
      { rootMargin: '250px', threshold: 0.05 }
    );
    observer.observe(v);

    v.addEventListener('loadeddata', tryPlay);
    v.addEventListener('canplay', tryPlay);
    window.addEventListener('touchstart', tryPlay, { passive: true });
    window.addEventListener('scroll', tryPlay, { passive: true });

    return () => {
      observer.disconnect();
      v.removeEventListener('loadeddata', tryPlay);
      v.removeEventListener('canplay', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('scroll', tryPlay);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      disablePictureInPicture
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        transform: 'translateZ(0)'
      }}
    />
  );
}

export default function VisualsGallerySection() {
  const [lightbox, setLightbox] = useState(null);
  const lightboxVideoRef = useRef(null);

  useEffect(() => {
    if (!lightbox?.videoSrc) return;
    const v = lightboxVideoRef.current;
    if (!v) return;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    const p = v.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
    }
  }, [lightbox]);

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
                Original artist portraits and live performance captures from NKD’s official press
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
            // Top row: 4 editorial photo frames (span 3 each); Bottom row: 2 live video reels (span 6 each)
            const colSpan = item.videoSrc ? 'span 6' : 'span 3';
            const height = item.videoSrc ? '420px' : '400px';

            return (
              <div
                key={item.id}
                className={`gallery-cell ${item.videoSrc ? 'is-video' : ''}`}
                style={{ gridColumn: colSpan }}
              >
                <RevealOnScroll delay={idx * 75}>
                  <figure style={{ margin: 0 }}>
                    <div
                      className="photo-frame"
                      onClick={() => setLightbox(item)}
                      style={{
                        height,
                        border: '3px solid var(--accent-lime)',
                        cursor: 'pointer',
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)'
                      }}
                    >
                      {item.videoSrc ? (
                        <GalleryVideo src={item.videoSrc} poster={item.src} />
                      ) : (
                        <img
                          src={item.src}
                          alt={item.title}
                          style={{ objectPosition: item.id === 'gal-console' ? 'center center' : 'center 20%' }}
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
                ref={lightboxVideoRef}
                src={lightbox.videoSrc}
                poster={lightbox.src}
                controls
                autoPlay
                playsInline
                preload="auto"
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
        @media (min-width: 821px) and (max-width: 1080px) {
          .gallery-mosaic .gallery-cell:not(.is-video) { grid-column: span 6 !important; }
        }
        @media (max-width: 820px) {
          .gallery-mosaic { grid-template-columns: 1fr !important; }
          .gallery-mosaic .gallery-cell,
          .gallery-mosaic .gallery-cell:not(.is-video),
          .gallery-mosaic .gallery-cell.is-video { grid-column: 1 / -1 !important; width: 100% !important; }
          .gallery-cell .photo-frame { height: 340px !important; }
          .gallery-cell.is-video .photo-frame { height: 380px !important; }
        }
      `}</style>
    </section>
  );
}
