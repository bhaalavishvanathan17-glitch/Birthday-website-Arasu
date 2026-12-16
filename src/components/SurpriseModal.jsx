import React, { useEffect, useRef } from 'react';
import { Sparkles, X } from 'lucide-react';
import { OutlinedGoldHeart } from './Header';

const FLOATING_HEARTS = [
  { left: '8%', size: 22, delay: '0s', duration: '5.6s' },
  { left: '19%', size: 16, delay: '1.1s', duration: '6.2s' },
  { left: '33%', size: 26, delay: '2.3s', duration: '5.2s' },
  { left: '49%', size: 18, delay: '0.7s', duration: '6.6s' },
  { left: '66%', size: 24, delay: '1.8s', duration: '5.9s' },
  { left: '80%', size: 19, delay: '0.3s', duration: '5.4s' },
  { left: '91%', size: 25, delay: '2.6s', duration: '6.1s' },
];

export default function SurpriseModal({
  isOpen,
  onClose,
  badge,
  title,
  message,
  wish,
  signature,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId = null;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#FFD75A', '#FFE99A', '#00D936', '#8CFF36', '#FFF8E8'];
    const particles = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 1.5 + Math.random() * 2.4,
      vx: -0.9 + Math.random() * 1.8,
      rot: Math.random() * Math.PI * 2,
      vRot: -0.05 + Math.random() * 0.1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.88;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      animId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="surprise-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="surprise-modal-title"
      onClick={onClose}
    >
      <canvas ref={canvasRef} className="surprise-confetti-canvas" aria-hidden="true" />

      <div className="surprise-floating-hearts" aria-hidden="true">
        {FLOATING_HEARTS.map((item, idx) => (
          <span
            key={idx}
            className="modal-floating-heart"
            style={{
              left: item.left,
              animationDelay: item.delay,
              animationDuration: item.duration,
            }}
          >
            <OutlinedGoldHeart size={item.size} />
          </span>
        ))}
      </div>

      <div className="surprise-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-icon"
          onClick={onClose}
          aria-label="Close surprise message"
        >
          <X size={18} />
        </button>

        <div className="modal-badge">
          <Sparkles size={14} />
          <span>{badge}</span>
        </div>

        <h2 id="surprise-modal-title" className="modal-title">
          {title}
        </h2>

        <p className="modal-message">{message}</p>

        <div className="modal-wish-box">
          “{wish}”
        </div>

        <p className="modal-signature">{signature} ♡</p>

        <button type="button" className="modal-close-btn" onClick={onClose}>
          Close Surprise
        </button>
      </div>
    </div>
  );
}
