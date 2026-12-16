import { useEffect, useState } from 'react';
import { Play, Square, ExternalLink, Music, Youtube, Music2 } from 'lucide-react';
import { ALL_RELEASES, ARTIST_PROFILE, SPOTIFY_ARTIST_ID, TRACKS } from '../data/epkData';
import { synthEngine } from '../audio/synthEngine';
import RevealOnScroll from './RevealOnScroll';

const YT_FEATURED_VIDEOS = [
  { id: 'BkDRynP-hLM', label: 'Posham Pa (Official Lyrical Video)' },
  { id: 'cdmn3dDvtmY', label: 'Ram Siya Ram (Official Remix)' }
];

export default function AudioDeckSection() {
  const [audioState, setAudioState] = useState({
    isPlaying: synthEngine.isPlaying,
    currentTrack: synthEngine.currentTrack || TRACKS[0],
    mode: synthEngine.mode
  });
  const [embedTrackId, setEmbedTrackId] = useState(null);
  // Featured YouTube video IDs from NKD (@djnkdindia)
  const [activeYtVideoId, setActiveYtVideoId] = useState('BkDRynP-hLM');
  const [ytAutoplay, setYtAutoplay] = useState(false);

  useEffect(() => {
    return synthEngine.subscribe((s) =>
      setAudioState({
        isPlaying: s.isPlaying,
        currentTrack: s.currentTrack || TRACKS[0],
        mode: s.mode
      })
    );
  }, []);

  const activeTrack = audioState.currentTrack || TRACKS[0];
  const embedSrc = embedTrackId
    ? `https://open.spotify.com/embed/track/${embedTrackId}?utm_source=generator&theme=0`
    : `https://open.spotify.com/embed/artist/${SPOTIFY_ARTIST_ID}?utm_source=generator&theme=0`;

  const ytEmbedSrc = `https://www.youtube.com/embed/${activeYtVideoId}?rel=0${ytAutoplay ? '&autoplay=1' : ''}`;

  const handlePlayRelease = (item) => {
    // If track has an official YouTube video ID (e.g. Ram Siya Ram: cdmn3dDvtmY), play it directly in the YouTube Embed Player!
    if (item.youtubeVideoId) {
      synthEngine.stop();
      setActiveYtVideoId(item.youtubeVideoId);
      setYtAutoplay(true);
      const ytEl = document.getElementById('yt-embed-card');
      if (ytEl) ytEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (item.previewId) {
      const matched = TRACKS.find((t) => t.id === item.previewId);
      if (matched) {
        synthEngine.playTrack(matched);
        if (matched.spotifyTrackId) setEmbedTrackId(matched.spotifyTrackId);
        return;
      }
    }

    synthEngine.playTrack({
      id: item.title,
      title: item.title,
      artist: item.credit,
      bpm: item.synthPreset?.bpm || 126,
      key: 'A Min',
      cover: '/images/nkd-live-console.jpg',
      spotifyUrl: item.spotifyUrl,
      previewUrl: item.previewUrl,
      synthPreset: item.synthPreset
    });
  };

  return (
    <section
      id="audio"
      style={{
        background: 'rgba(15, 16, 14, 0.86)',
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
              <span className="ed-kicker">02 — Official YouTube &amp; Spotify Players</span>
              <h2 className="ed-title" style={{ marginTop: '0.85rem' }}>
                PLAYABLE <span style={{ color: 'var(--accent-lime)' }}>RELEASES</span>
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href={ARTIST_PROFILE.spotifyProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="ed-btn ed-btn-primary"
                style={{ padding: '0.7rem 1.25rem', fontSize: '0.72rem' }}
              >
                <Music size={13} /> Follow on Spotify
              </a>
              <a
                href="https://www.youtube.com/@djnkdindia"
                target="_blank"
                rel="noreferrer"
                className="ed-btn ed-btn-subtle"
                style={{ padding: '0.7rem 1.25rem', fontSize: '0.72rem' }}
              >
                <Youtube size={13} color="#fffd01" /> Subscribe on YouTube
              </a>
              <a
                href="https://soundcloud.com/djnkd"
                target="_blank"
                rel="noreferrer"
                className="ed-btn ed-btn-subtle"
                style={{ padding: '0.7rem 1.25rem', fontSize: '0.72rem' }}
              >
                SoundCloud <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </RevealOnScroll>

        {/* Dual Official Players: Left = Embedded YouTube Video Player (Ram Siya Ram + @djnkdindia), Right = Spotify Embed */}
        <RevealOnScroll delay={80}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
              gap: '2.5rem',
              alignItems: 'stretch',
              paddingBottom: '3.5rem',
              borderBottom: '1px solid var(--hairline)'
            }}
          >
            {/* Left: Official Embedded YouTube Player */}
            <div
              id="yt-embed-card"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--hairline-lime)',
                padding: 'clamp(1rem, 2.5vw, 1.35rem)',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.9rem',
                minWidth: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <Youtube size={15} /> Official YouTube Player — @djnkdindia
                </span>
                <a
                  href="https://www.youtube.com/@djnkdindia?sub_confirmation=1"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    background: '#ff0033',
                    color: '#ffffff',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '0.32rem 0.7rem',
                    borderRadius: '4px',
                    textDecoration: 'none'
                  }}
                >
                  Subscribe on YouTube
                </a>
              </div>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '310px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid var(--hairline)',
                  background: '#090a08'
                }}
              >
                <iframe
                  title="NKD Official YouTube Player"
                  src={ytEmbedSrc}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {YT_FEATURED_VIDEOS.map((vid) => {
                  const selected = activeYtVideoId === vid.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        synthEngine.stop();
                        setActiveYtVideoId(vid.id);
                        setYtAutoplay(true);
                      }}
                      style={{
                        background: selected ? 'var(--accent-lime)' : 'rgba(255, 255, 255, 0.05)',
                        color: selected ? '#0f100e' : '#ffffff',
                        border: selected ? '1px solid var(--accent-lime)' : '1px solid var(--hairline)',
                        borderRadius: '4px',
                        padding: '0.32rem 0.65rem',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        cursor: 'pointer'
                      }}
                    >
                      {vid.label}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-soft)' }}>
                  Now Featured:{' '}
                  {YT_FEATURED_VIDEOS.find((v) => v.id === activeYtVideoId)?.label || 'Official YouTube Release'}
                </span>
                <a
                  href="https://www.youtube.com/@djnkdindia"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  Open YouTube Profile <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Right: Official Embedded Spotify Player */}
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--hairline-lime)',
                padding: 'clamp(1rem, 2.5vw, 1.35rem)',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem',
                minWidth: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <Music size={15} /> Official Spotify Player — NKD
                </span>
                {embedTrackId && (
                  <button
                    type="button"
                    onClick={() => setEmbedTrackId(null)}
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--hairline)',
                      color: 'var(--ink-soft)',
                      fontSize: '0.68rem',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Show Artist Top Tracks
                  </button>
                )}
              </div>

              <iframe
                title="NKD Official Spotify Player"
                src={embedSrc}
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                style={{ borderRadius: '8px', background: '#121212' }}
              />
            </div>
          </div>
        </RevealOnScroll>

        {/* Spotify Direct Stream Previews Row */}
        <RevealOnScroll delay={110}>
          <div style={{ paddingTop: '2.75rem', paddingBottom: '2.75rem', borderBottom: '1px solid var(--hairline)' }}>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-lime)',
                marginBottom: '1.25rem'
              }}
            >
              Spotify Direct Stream Previews — Play on Page or Spotify
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                gap: '1rem'
              }}
            >
              {TRACKS.map((track) => {
                const isSelected = activeTrack.id === track.id;
                const isThisPlaying = isSelected && audioState.isPlaying;

                return (
                  <div
                    key={track.id}
                    onClick={() => {
                      synthEngine.playTrack(track);
                      if (track.spotifyTrackId) setEmbedTrackId(track.spotifyTrackId);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        synthEngine.playTrack(track);
                      }
                    }}
                    style={{
                      padding: '1rem',
                      borderRadius: '4px',
                      border: `1px solid ${isSelected ? 'var(--accent-lime)' : 'var(--hairline)'}`,
                      background: isSelected ? 'rgba(255, 253, 1, 0.08)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem 1rem',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                      <span
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '50%',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: `1.5px solid ${isThisPlaying ? 'var(--accent-lime)' : 'var(--hairline-lime)'}`,
                          background: isThisPlaying ? 'var(--accent-lime)' : 'transparent',
                          color: isThisPlaying ? 'var(--ink-on-lime)' : 'var(--accent-lime)',
                          flexShrink: 0
                        }}
                      >
                        {isThisPlaying ? <Square size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
                      </span>

                      <div>
                        <div style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff' }}>
                          {track.title}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                          {track.artist} · {track.duration}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }} onClick={(e) => e.stopPropagation()}>
                      <a
                        href={track.spotifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: 'var(--ink-on-lime)',
                          background: 'var(--accent-lime)',
                          padding: '0.28rem 0.55rem',
                          borderRadius: '3px',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        Spotify <ExternalLink size={10} />
                      </a>
                      {track.youtubeUrl && (
                        <a
                          href={track.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            fontSize: '0.66rem',
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: '#ffffff',
                            border: '1px solid rgba(255, 255, 255, 0.25)',
                            padding: '0.26rem 0.55rem',
                            borderRadius: '3px',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <Youtube size={11} color="#ff0033" /> YT
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* Complete 13-Release Press Kit Catalog (Only Accurate Platform Links per Track!) */}
        <RevealOnScroll delay={140}>
          <div style={{ paddingTop: '2.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.25rem'
              }}
            >
              <h3
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-lime)'
                }}
              >
                Press Kit Discography — All {ALL_RELEASES.length} Releases
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                Catalog 01–{String(ALL_RELEASES.length).padStart(2, '0')}
              </span>
            </div>

            {audioState.isPlaying && (
              <div
                style={{
                  marginBottom: '1.25rem',
                  padding: '0.85rem 1rem',
                  background: 'rgba(255, 253, 1, 0.1)',
                  border: '1px solid var(--hairline-lime)',
                  borderRadius: '4px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem'
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-lime)' }}>
                    {audioState.mode === 'mp3' ? '● Streaming Official Audio Preview' : '● Playing Synth Preview'}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff' }}>
                    {activeTrack.title} <span style={{ color: 'var(--ink-soft)', fontWeight: 400 }}>— {activeTrack.artist}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => synthEngine.stop()}
                  className="ed-btn ed-btn-primary"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.68rem' }}
                >
                  <Square size={11} fill="currentColor" /> Stop
                </button>
              </div>
            )}

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
                columnGap: '2.5rem'
              }}
            >
              {ALL_RELEASES.map((item, idx) => {
                const isThisPlaying = item.youtubeVideoId
                  ? ytAutoplay && activeYtVideoId === item.youtubeVideoId
                  : audioState.isPlaying &&
                    (activeTrack.id === item.previewId || activeTrack.id === item.title);

                return (
                  <div
                    key={item.title}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.65rem 0.85rem',
                      padding: '0.95rem 0',
                      borderBottom: '1px solid var(--hairline)'
                    }}
                  >
                    <div
                      onClick={() => handlePlayRelease(item)}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '0.75rem',
                        cursor: 'pointer',
                        flex: '1 1 200px',
                        minWidth: 0
                      }}
                    >
                      <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-lime)' }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#ffffff' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-soft)' }}>
                          {item.credit} · {item.type}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
                      <button
                        type="button"
                        onClick={() => handlePlayRelease(item)}
                        aria-label={`Play ${item.title}`}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          border: '1px solid var(--hairline-lime)',
                          background: isThisPlaying ? 'var(--accent-lime)' : 'transparent',
                          color: isThisPlaying ? 'var(--ink-on-lime)' : 'var(--accent-lime)',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {isThisPlaying ? <Square size={10} fill="currentColor" /> : <Play size={10} fill="currentColor" />}
                      </button>

                      {item.spotifyUrl && (
                        <a
                          href={item.spotifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            letterSpacing: '0.09em',
                            textTransform: 'uppercase',
                            color: 'var(--ink-on-lime)',
                            background: 'var(--accent-lime)',
                            textDecoration: 'none',
                            borderRadius: '3px',
                            padding: '0.3rem 0.55rem'
                          }}
                        >
                          Spotify <ExternalLink size={10} />
                        </a>
                      )}

                      {item.soundcloudUrl && (
                        <a
                          href={item.soundcloudUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            letterSpacing: '0.09em',
                            textTransform: 'uppercase',
                            color: '#ffffff',
                            background: '#ff5500',
                            textDecoration: 'none',
                            borderRadius: '3px',
                            padding: '0.3rem 0.55rem'
                          }}
                        >
                          <Music2 size={11} /> SC
                        </a>
                      )}

                      {item.youtubeUrl && (
                        <a
                          href={item.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            letterSpacing: '0.09em',
                            textTransform: 'uppercase',
                            color: '#ffffff',
                            border: '1px solid rgba(255, 255, 255, 0.24)',
                            textDecoration: 'none',
                            borderRadius: '3px',
                            padding: '0.28rem 0.52rem'
                          }}
                        >
                          <Youtube size={11} color="#ff0033" /> YT
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
