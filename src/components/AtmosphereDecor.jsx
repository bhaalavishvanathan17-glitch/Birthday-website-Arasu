import React from 'react';
import { OutlinedGoldHeart } from './Header';
import FireworksCanvas from './FireworksCanvas';

function CornerFoliage({ className }) {
  return (
    <svg viewBox="0 0 280 230" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="darkLeafA" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2C7027" />
          <stop offset="55%" stopColor="#0E3D13" />
          <stop offset="100%" stopColor="#031A06" />
        </linearGradient>
        <linearGradient id="darkLeafB" x1="20" y1="0" x2="180" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B8E32" />
          <stop offset="60%" stopColor="#124E18" />
          <stop offset="100%" stopColor="#041E08" />
        </linearGradient>
      </defs>

      {/* Main curved stems */}
      <path d="M-10 10 C45 26, 95 62, 148 124" stroke="#184F1B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M18 -6 C75 18, 128 38, 198 56" stroke="#144417" strokeWidth="3" strokeLinecap="round" />
      <path d="M4 42 C24 94, 48 148, 88 206" stroke="#103812" strokeWidth="2.8" strokeLinecap="round" />

      {/* Leaves along upper branch */}
      <path d="M22 14 C54 2, 74 14, 70 32 C48 38, 30 30, 22 14 Z" fill="url(#darkLeafB)" />
      <path d="M68 18 C102 4, 128 16, 124 38 C98 44, 78 36, 68 18 Z" fill="url(#darkLeafA)" />
      <path d="M120 34 C156 18, 182 28, 178 48 C154 56, 132 50, 120 34 Z" fill="url(#darkLeafB)" />
      <path d="M162 46 C192 34, 214 44, 210 60 C188 66, 172 60, 162 46 Z" fill="url(#darkLeafA)" />

      {/* Hanging leaves */}
      <path d="M46 38 C76 42, 92 64, 80 82 C58 76, 46 58, 46 38 Z" fill="url(#darkLeafA)" />
      <path d="M84 62 C118 62, 134 86, 122 104 C98 98, 84 82, 84 62 Z" fill="url(#darkLeafB)" />
      <path d="M118 92 C148 92, 166 114, 152 132 C130 128, 118 112, 118 92 Z" fill="url(#darkLeafA)" />
      <path d="M26 76 C56 84, 68 106, 54 122 C34 114, 24 96, 26 76 Z" fill="url(#darkLeafB)" />
      <path d="M44 122 C74 128, 88 152, 72 168 C52 162, 42 142, 44 122 Z" fill="url(#darkLeafA)" />
      <path d="M68 162 C96 170, 106 192, 90 206 C72 198, 64 180, 68 162 Z" fill="url(#darkLeafB)" />

      {/* Leaf vein accents */}
      <path d="M72 20 L114 34" stroke="rgba(140, 255, 110, 0.18)" strokeWidth="1" />
      <path d="M124 36 L168 46" stroke="rgba(140, 255, 110, 0.18)" strokeWidth="1" />
      <path d="M88 66 L116 96" stroke="rgba(140, 255, 110, 0.16)" strokeWidth="1" />
    </svg>
  );
}

function FairyLights({ className }) {
  const bulbs = [
    { cx: 36, cy: 62, cls: 'b1', r: 5 },
    { cx: 88, cy: 84, cls: 'b2', r: 5.5 },
    { cx: 146, cy: 90, cls: 'b3', r: 5 },
    { cx: 204, cy: 80, cls: 'b4', r: 5.5 },
    { cx: 256, cy: 58, cls: 'b5', r: 5 },
  ];

  return (
    <svg viewBox="0 0 320 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBE6" />
          <stop offset="32%" stopColor="#FFD966" stopOpacity="0.92" />
          <stop offset="68%" stopColor="#FFA812" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFA812" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Draped Wire */}
      <path
        d="M-6 28 Q 130 118 296 36"
        stroke="rgba(255, 224, 130, 0.52)"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M8 10 Q 124 88 265 18"
        stroke="rgba(255, 224, 130, 0.28)"
        strokeWidth="1.1"
        fill="none"
      />

      {bulbs.map((b, idx) => (
        <g key={idx} className={`fairy-bulb ${b.cls}`}>
          <circle cx={b.cx} cy={b.cy} r={b.r * 4.4} fill="url(#bulbGlow)" />
          <circle cx={b.cx} cy={b.cy} r={b.r} fill="#FFF7D6" />
        </g>
      ))}
    </svg>
  );
}

function WhiteRoseCluster({ className }) {
  return (
    <svg viewBox="0 0 280 240" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="roseOuter" cx="45%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="55%" stopColor="#EFE5CC" />
          <stop offset="100%" stopColor="#BDAE89" />
        </radialGradient>
        <radialGradient id="roseCenter" cx="45%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#FFF8E3" />
          <stop offset="60%" stopColor="#F2DFB4" />
          <stop offset="100%" stopColor="#C9B27D" />
        </radialGradient>
        <linearGradient id="roseLeaf" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#358C30" />
          <stop offset="60%" stopColor="#124E18" />
          <stop offset="100%" stopColor="#041F08" />
        </linearGradient>
      </defs>

      {/* Emerald Foliage Leaves */}
      <path d="M18 190 C28 130, 68 96, 108 118 C82 152, 54 176, 18 190 Z" fill="url(#roseLeaf)" />
      <path d="M60 198 C90 144, 146 122, 186 154 C146 184, 104 202, 60 198 Z" fill="url(#roseLeaf)" />
      <path d="M106 218 C148 182, 198 176, 224 206 C188 226, 144 232, 106 218 Z" fill="url(#roseLeaf)" />
      <path d="M8 142 C24 96, 62 72, 86 96 C66 124, 38 138, 8 142 Z" fill="url(#roseLeaf)" />

      {/* Baby's Breath Sprigs */}
      <g stroke="rgba(164, 220, 146, 0.55)" strokeWidth="1.2">
        <path d="M55 128 L34 86 M44 108 L22 98 M49 116 L68 94" />
        <path d="M118 146 L152 112 M136 128 L144 102 M142 122 L168 124" />
        <path d="M158 192 L204 178 M180 185 L196 164" />
      </g>
      {[
        [34, 86], [22, 98], [68, 94], [52, 80], [18, 114],
        [152, 112], [144, 102], [168, 124], [128, 108],
        [204, 178], [196, 164], [218, 186], [178, 166],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="4.8" fill="#FFF9E6" />
          <circle cx={cx} cy={cy} r="2" fill="#FFE6A3" />
        </g>
      ))}

      {/* Main White Rose */}
      <g transform="translate(88, 168)">
        {/* Outer Petals */}
        <ellipse cx="-26" cy="4" rx="22" ry="18" transform="rotate(-18 -26 4)" fill="url(#roseOuter)" />
        <ellipse cx="26" cy="2" rx="22" ry="18" transform="rotate(20 26 2)" fill="url(#roseOuter)" />
        <ellipse cx="0" cy="22" rx="24" ry="17" fill="url(#roseOuter)" />
        <ellipse cx="-16" cy="-18" rx="20" ry="17" transform="rotate(-24 -16 -18)" fill="url(#roseOuter)" />
        <ellipse cx="18" cy="-18" rx="20" ry="17" transform="rotate(24 18 -18)" fill="url(#roseOuter)" />

        {/* Mid Petals */}
        <circle cx="0" cy="-2" r="24" fill="url(#roseCenter)" stroke="rgba(165, 145, 98, 0.35)" strokeWidth="1.2" />
        <path
          d="M-18 -6 C-12 -22, 12 -22, 18 -6 C20 10, 6 18, -6 16 C-18 14, -22 2, -18 -6 Z"
          fill="#FFFDF6"
          stroke="rgba(176, 152, 98, 0.35)"
          strokeWidth="1.2"
        />
        {/* Inner Swirl */}
        <path
          d="M-8 -4 C-6 -12, 8 -12, 10 -3 C10 6, -4 9, -8 2 C-10 -2, -4 -6, 2 -4 C5 -3, 4 2, -1 2"
          stroke="#BFA46A"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Secondary Smaller Rose */}
      <g transform="translate(36, 198) scale(0.68)">
        <circle cx="0" cy="0" r="26" fill="url(#roseOuter)" />
        <circle cx="0" cy="-2" r="18" fill="url(#roseCenter)" />
        <path
          d="M-10 -3 C-6 -12, 8 -12, 10 -2 C10 6, -4 9, -8 2"
          stroke="#BFA46A"
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

const CONFETTI_ITEMS = [
  { top: '24%', left: '19%', rot: '-26deg', delay: '0s' },
  { top: '35%', left: '14.5%', rot: '38deg', delay: '1.2s' },
  { top: '47%', left: '17.8%', rot: '14deg', delay: '2.4s' },
  { top: '60%', left: '15.2%', rot: '-40deg', delay: '0.7s' },
  { top: '23%', right: '18.5%', rot: '22deg', delay: '1.6s' },
  { top: '41%', right: '22.5%', rot: '-32deg', delay: '2.9s' },
  { top: '53%', right: '20.5%', rot: '42deg', delay: '0.4s' },
];

const SPARKLE_ITEMS = [
  { top: '18%', left: '30%', size: 4, delay: '0.3s' },
  { top: '32%', left: '34%', size: 3, delay: '1.7s' },
  { top: '42%', left: '31%', size: 5, delay: '2.5s' },
  { top: '22%', right: '28%', size: 4, delay: '0.9s' },
  { top: '36%', right: '32%', size: 3, delay: '2.1s' },
  { top: '46%', right: '27%', size: 5, delay: '1.1s' },
  { top: '58%', left: '26%', size: 4, delay: '1.4s' },
  { top: '57%', right: '26%', size: 4, delay: '0.6s' },
];

const FALLING_FLOWERS = [
  { left: '9%', size: 16, duration: '11s', delay: '0s', variant: 'blossom' },
  { left: '17%', size: 13, duration: '13.5s', delay: '-4s', variant: 'petal' },
  { left: '26%', size: 15, duration: '12s', delay: '-8s', variant: 'blossom' },
  { left: '38%', size: 12, duration: '14.5s', delay: '-2s', variant: 'petal' },
  { left: '63%', size: 13, duration: '13s', delay: '-6s', variant: 'petal' },
  { left: '74%', size: 16, duration: '11.5s', delay: '-3s', variant: 'blossom' },
  { left: '84%', size: 14, duration: '12.8s', delay: '-9s', variant: 'petal' },
  { left: '92%', size: 15, duration: '10.8s', delay: '-5s', variant: 'blossom' },
];

function FallingFlowerSvg({ variant, size }) {
  if (variant === 'petal') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2C16.5 5 19 10.5 16.5 16C14.5 20 9.5 21.5 7 18C4.5 14.5 6.5 6 12 2Z"
          fill="#FFF8E3"
          opacity="0.88"
        />
        <path
          d="M12 4C14 8 14 14 11 18"
          stroke="#E5C882"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="7" r="4.8" fill="#FFFDF5" opacity="0.9" />
      <circle cx="20.5" cy="12" r="4.8" fill="#FFF8E4" opacity="0.88" />
      <circle cx="18" cy="19.5" r="4.8" fill="#F4E5C0" opacity="0.86" />
      <circle cx="10" cy="19.5" r="4.8" fill="#FFF8E4" opacity="0.88" />
      <circle cx="7.5" cy="12" r="4.8" fill="#FFFDF5" opacity="0.9" />
      <circle cx="14" cy="14" r="3.2" fill="#FFD75A" />
    </svg>
  );
}

export default function AtmosphereDecor({ fireworksBoost = false }) {
  return (
    <div className="decor-layer" aria-hidden="true">
      {/* Ambient Emerald & Gold Fireworks */}
      <FireworksCanvas boost={fireworksBoost} />

      {/* Gentle Falling White Flowers & Petals */}
      <div className="falling-flowers-layer">
        {FALLING_FLOWERS.map((flower, idx) => (
          <span
            key={`flower-${idx}`}
            className="falling-flower"
            style={{
              left: flower.left,
              animationDuration: flower.duration,
              animationDelay: flower.delay,
            }}
          >
            <FallingFlowerSvg variant={flower.variant} size={flower.size} />
          </span>
        ))}
      </div>
      {/* Corner Dark Green Leaves */}
      <CornerFoliage className="corner-foliage left" />
      <CornerFoliage className="corner-foliage right" />

      {/* Warm Golden Fairy Lights */}
      <FairyLights className="fairy-lights-svg left" />
      <FairyLights className="fairy-lights-svg right" />

      {/* Floating Outlined Gold Hearts */}
      <OutlinedGoldHeart size={24} className="ambient-heart left-mid" />
      <OutlinedGoldHeart size={30} className="ambient-heart right-mid" />

      {/* Floating Golden Confetti */}
      {CONFETTI_ITEMS.map((item, idx) => (
        <span
          key={`conf-${idx}`}
          className="confetti-piece"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            transform: `rotate(${item.rot})`,
            animationDelay: item.delay,
          }}
        />
      ))}

      {/* Glowing Golden Particles */}
      {SPARKLE_ITEMS.map((dot, idx) => (
        <span
          key={`spark-${idx}`}
          className="sparkle-dot"
          style={{
            top: dot.top,
            left: dot.left,
            right: dot.right,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: dot.delay,
          }}
        />
      ))}

      {/* Bottom Corner White Roses & Foliage */}
      <WhiteRoseCluster className="corner-roses left" />
      <WhiteRoseCluster className="corner-roses right" />

      {/* Reflective Floor & Soft Golden Lights */}
      <div className="reflective-floor">
        <div className="floor-glow-spot floor-glow-left" />
        <div className="floor-glow-spot floor-glow-right" />
      </div>
    </div>
  );
}
