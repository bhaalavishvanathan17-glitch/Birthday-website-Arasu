import React, { useEffect, useRef } from 'react';

const PALETTES = [
  ['#FFD75A', '#FFE99A', '#FFF8E8'],
  ['#00D936', '#8CFF36', '#FFE99A'],
  ['#FFE99A', '#52F238', '#FFF8E8'],
];

export default function FireworksCanvas({ boost = false }) {
  const canvasRef = useRef(null);
  const boostRef = useRef(boost);

  useEffect(() => {
    boostRef.current = boost;
  }, [boost]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    let animId = null;
    const sparks = [];
    const rockets = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const createBurst = (x, y, count = 34) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.4 + Math.random() * 2.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.92,
          decay: 0.012 + Math.random() * 0.01,
          size: 1.6 + Math.random() * 1.8,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    };

    const launchRocket = () => {
      // Keep bursts mostly in the upper outer framing zones so center text stays crisp
      const zones = [
        [0.14, 0.28],
        [0.72, 0.86],
        [0.24, 0.4],
        [0.6, 0.76],
      ];
      const [minX, maxX] = zones[Math.floor(Math.random() * zones.length)];
      const startX = canvas.width * (minX + Math.random() * (maxX - minX));
      const targetY = canvas.height * (0.12 + Math.random() * 0.22);
      rockets.push({
        x: startX,
        y: canvas.height * 0.65,
        vy: -(4.8 + Math.random() * 2.1),
        vx: (Math.random() - 0.5) * 0.7,
        targetY,
        color: Math.random() > 0.45 ? '#FFE99A' : '#8CFF36',
      });
    };

    // Launch two subtle opening bursts
    createBurst(canvas.width * 0.24, canvas.height * 0.22, 28);
    createBurst(canvas.width * 0.76, canvas.height * 0.24, 28);

    let lastLaunch = performance.now();

    const tick = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const interval = boostRef.current ? 750 : 1850;
      if (now - lastLaunch > interval) {
        launchRocket();
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.992;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.1, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.globalAlpha = 0.85;
        ctx.fill();

        if (r.y <= r.targetY) {
          createBurst(r.x, r.y, boostRef.current ? 42 : 30);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.028; // gentle gravity
        s.vx *= 0.985;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
}
