import { useEffect, useRef, useState } from 'react';
import { synthEngine } from '../audio/synthEngine';

const STAGE_REEL_FRAMES = [
  '/images/nkd-red-booth.jpg',
  '/images/nkd-stage-wide.jpg',
  '/images/nkd-live-console.jpg',
  '/images/nkd-producer-studio.jpg'
];

// Pure Soft Club & Disco Ambient Lights (Zero lasers, zero sharp beams) + luminous subtle video reel
export default function AmbientMotionBg() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.4 });
  const [frameIdx, setFrameIdx] = useState(0);
  const [hasVideoReel, setHasVideoReel] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % STAGE_REEL_FRAMES.length);
    }, 6200);
    return () => clearInterval(id);
  }, []);

  // Ensure mobile browsers (iOS Safari / Android Chrome / Low Power Mode) reliably start & resume the background video
  useEffect(() => {
    if (!hasVideoReel) return;
    const v = videoRef.current;
    if (!v) return;

    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    const tryPlay = () => {
      if (!v || !v.paused) return;
      const p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setVideoPlaying(true)).catch(() => {});
      }
    };

    const onVisibility = () => {
      if (!document.hidden) tryPlay();
    };

    tryPlay();
    v.addEventListener('loadedmetadata', tryPlay);
    v.addEventListener('canplay', tryPlay);
    window.addEventListener('touchstart', tryPlay, { passive: true });
    window.addEventListener('pointerdown', tryPlay, { passive: true });
    window.addEventListener('scroll', tryPlay, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      v.removeEventListener('loadedmetadata', tryPlay);
      v.removeEventListener('canplay', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('scroll', tryPlay);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [hasVideoReel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMove = (e) => {
      pointerRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      };
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });

    // Soft floating disco bokeh particles (pure circular lights, no lines)
    const bokehCount = 36;
    const bokehColors = ['255, 253, 1', '0, 229, 255', '255, 46, 147', '59, 130, 246', '168, 85, 247'];
    const bokeh = Array.from({ length: bokehCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.08 - Math.random() * 0.25,
      r: 2 + Math.random() * 5,
      alpha: 0.14 + Math.random() * 0.24,
      rgb: bokehColors[Math.floor(Math.random() * bokehColors.length)]
    }));

    // Drifting soft circular club / disco light pools
    const clubLights = [
      { bx: 0.22, by: 0.28, rx: 0.12, ry: 0.1, sx: 0.42, sy: 0.31, radius: 0.46, rgb: '255, 253, 1', baseA: 0.14 },
      { bx: 0.78, by: 0.3, rx: 0.13, ry: 0.12, sx: 0.35, sy: 0.48, radius: 0.48, rgb: '34, 82, 220', baseA: 0.16 },
      { bx: 0.52, by: 0.65, rx: 0.16, ry: 0.1, sx: 0.29, sy: 0.37, radius: 0.44, rgb: '255, 46, 147', baseA: 0.11 },
      { bx: 0.32, by: 0.72, rx: 0.14, ry: 0.11, sx: 0.38, sy: 0.26, radius: 0.42, rgb: '255, 253, 1', baseA: 0.1 }
    ];

    const freq = new Uint8Array(64);
    let t = 0;
    let raf;

    const render = () => {
      t += 0.0055;
      ctx.clearRect(0, 0, w, h);

      synthEngine.getFrequencyData(freq);
      let energy = 0;
      for (let i = 0; i < 10; i++) energy += freq[i];
      const pulse = energy / (10 * 255);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // 1. Smooth drifting disco / club radial lights (no beams, no cones, no lasers)
      const baseDim = Math.max(w, h);
      const pxOffset = (pointerRef.current.x - 0.5) * 40;
      const pyOffset = (pointerRef.current.y - 0.5) * 30;

      clubLights.forEach((light, i) => {
        const lx = w * (light.bx + Math.sin(t * light.sx + i * 1.3) * light.rx) + pxOffset * 0.6;
        const ly = h * (light.by + Math.cos(t * light.sy + i * 1.7) * light.ry) + pyOffset * 0.6;
        const rad = baseDim * light.radius * (1 + pulse * 0.16);
        const alpha = light.baseA + pulse * 0.11;

        const grad = ctx.createRadialGradient(lx, ly, 0, lx, ly, rad);
        grad.addColorStop(0, `rgba(${light.rgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${light.rgb}, ${(alpha * 0.42).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${light.rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(lx, ly, rad, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Soft floating bokeh light orbs
      for (const b of bokeh) {
        b.x += b.vx;
        b.y += b.vy * (1 + pulse * 0.5);
        if (b.y < -15) {
          b.y = h + 15;
          b.x = Math.random() * w;
        }
        if (b.x < -15) b.x = w + 15;
        if (b.x > w + 15) b.x = -15;

        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 2.2);
        g.addColorStop(0, `rgba(${b.rgb}, ${(b.alpha * 0.95).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(${b.rgb}, ${(b.alpha * 0.35).toFixed(3)})`);
        g.addColorStop(1, `rgba(${b.rgb}, 0)`);

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden'
      }}
    >
      {(!hasVideoReel || !videoPlaying) &&
        STAGE_REEL_FRAMES.map((src, idx) => {
          const active = idx === frameIdx;
          return (
            <img
              key={src}
              src={src}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: active ? 0.16 : 0,
                transform: active ? 'scale(1.06)' : 'scale(1.0)',
                filter: 'blur(2px) brightness(1.2) saturate(1.1) contrast(1.08)',
                transition: 'opacity 2.4s ease-in-out, transform 7.5s ease-out'
              }}
            />
          );
        })}

      {hasVideoReel && (
        <video
          ref={videoRef}
          src="/videos/background-visual.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setVideoPlaying(true)}
          onError={() => setHasVideoReel(false)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: videoPlaying ? 0.3 : 0,
            transform: 'translateZ(0)',
            filter: 'brightness(1.38) contrast(1.08) saturate(1.14)',
            transition: 'opacity 0.6s ease'
          }}
        />
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 45%, rgba(15, 16, 14, 0.18) 0%, rgba(15, 16, 14, 0.58) 100%)'
        }}
      />

      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%'
        }}
      />
    </div>
  );
}
