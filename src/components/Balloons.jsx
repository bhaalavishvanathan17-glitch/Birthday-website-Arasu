import React from 'react';

function EmeraldBalloon({ idSuffix, stringVariant = 'wave-left' }) {
  const stringPath =
    stringVariant === 'curly-right'
      ? 'M100 226 C112 248, 86 270, 102 294 C116 316, 86 338, 100 364 C112 384, 92 404, 102 426'
      : stringVariant === 'curly-center'
        ? 'M100 226 C88 250, 114 274, 96 298 C82 320, 112 344, 98 370 C88 392, 106 412, 98 432'
        : 'M100 226 C92 256, 108 286, 97 318 C88 346, 104 374, 96 408';

  return (
    <svg viewBox="0 0 200 440" fill="none" className="w-full h-auto" aria-hidden="true">
      <defs>
        <radialGradient id={`emeraldBody-${idSuffix}`} cx="36%" cy="30%" r="68%" fx="34%" fy="28%">
          <stop offset="0%" stopColor="#A6FF8A" />
          <stop offset="18%" stopColor="#2CD64B" />
          <stop offset="48%" stopColor="#047D22" />
          <stop offset="78%" stopColor="#013D10" />
          <stop offset="100%" stopColor="#001906" />
        </radialGradient>
        <radialGradient id={`emeraldRim-${idSuffix}`} cx="78%" cy="76%" r="55%">
          <stop offset="0%" stopColor="#4AF562" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#009E29" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`goldString-${idSuffix}`} x1="90" y1="226" x2="110" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE99A" />
          <stop offset="50%" stopColor="#D69C24" />
          <stop offset="100%" stopColor="#8B5F0A" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* String */}
      <path
        d={stringPath}
        stroke={`url(#goldString-${idSuffix})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />

      {/* Knot */}
      <path d="M93 216 L107 216 L103 227 L97 227 Z" fill="#025216" />
      <ellipse cx="100" cy="226" rx="5" ry="2.5" fill="#0A7A27" />

      {/* Main 3D Balloon Sphere/Oval */}
      <path
        d="M100 18 C151 18, 184 58, 184 112 C184 168, 142 214, 100 218 C58 214, 16 168, 16 112 C16 58, 49 18, 100 18 Z"
        fill={`url(#emeraldBody-${idSuffix})`}
      />

      {/* Ambient Rim Reflection */}
      <path
        d="M100 18 C151 18, 184 58, 184 112 C184 168, 142 214, 100 218 C58 214, 16 168, 16 112 C16 58, 49 18, 100 18 Z"
        fill={`url(#emeraldRim-${idSuffix})`}
      />

      {/* Studio Softbox Highlight */}
      <ellipse
        cx="65"
        cy="68"
        rx="20"
        ry="34"
        transform="rotate(-24 65 68)"
        fill="rgba(225, 255, 228, 0.34)"
      />
      <ellipse
        cx="59"
        cy="57"
        rx="8"
        ry="15"
        transform="rotate(-24 59 57)"
        fill="rgba(255, 255, 255, 0.56)"
      />
      {/* Secondary subtle floor bounce */}
      <path
        d="M66 196 Q100 214 138 192"
        stroke="rgba(140, 255, 110, 0.25)"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function GoldBalloon({ idSuffix, stringVariant = 'curly-left' }) {
  const stringPath =
    stringVariant === 'curly-right'
      ? 'M100 226 C118 250, 82 276, 106 302 C126 326, 84 352, 104 378 C120 400, 92 418, 102 436'
      : 'M100 226 C86 250, 116 276, 94 302 C76 326, 116 352, 96 380 C82 400, 108 418, 98 436';

  return (
    <svg viewBox="0 0 200 440" fill="none" className="w-full h-auto" aria-hidden="true">
      <defs>
        <radialGradient id={`goldBody-${idSuffix}`} cx="35%" cy="30%" r="68%" fx="33%" fy="28%">
          <stop offset="0%" stopColor="#FFFBE0" />
          <stop offset="16%" stopColor="#FFE678" />
          <stop offset="46%" stopColor="#D99B1C" />
          <stop offset="76%" stopColor="#805107" />
          <stop offset="100%" stopColor="#3B2202" />
        </radialGradient>
        <radialGradient id={`goldRim-${idSuffix}`} cx="78%" cy="76%" r="54%">
          <stop offset="0%" stopColor="#FFE680" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#C48312" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`goldBalloonStr-${idSuffix}`} x1="90" y1="226" x2="110" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B3" />
          <stop offset="50%" stopColor="#DDA42B" />
          <stop offset="100%" stopColor="#8B5F0A" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Curly Ribbon String */}
      <path
        d={stringPath}
        stroke={`url(#goldBalloonStr-${idSuffix})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Knot */}
      <path d="M93 216 L107 216 L103 227 L97 227 Z" fill="#9E6A0C" />
      <ellipse cx="100" cy="226" rx="5" ry="2.5" fill="#DDA52E" />

      {/* Metallic Gold Balloon Body */}
      <path
        d="M100 18 C151 18, 184 58, 184 112 C184 168, 142 214, 100 218 C58 214, 16 168, 16 112 C16 58, 49 18, 100 18 Z"
        fill={`url(#goldBody-${idSuffix})`}
      />
      <path
        d="M100 18 C151 18, 184 58, 184 112 C184 168, 142 214, 100 218 C58 214, 16 168, 16 112 C16 58, 49 18, 100 18 Z"
        fill={`url(#goldRim-${idSuffix})`}
      />

      {/* Metallic Highlights */}
      <ellipse
        cx="65"
        cy="68"
        rx="21"
        ry="35"
        transform="rotate(-24 65 68)"
        fill="rgba(255, 252, 232, 0.42)"
      />
      <ellipse
        cx="58"
        cy="56"
        rx="9"
        ry="16"
        transform="rotate(-24 58 56)"
        fill="rgba(255, 255, 255, 0.7)"
      />
      <path
        d="M68 195 Q100 212 136 190"
        stroke="rgba(255, 232, 145, 0.35)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function Balloons() {
  return (
    <>
      {/* Left Side Cluster */}
      <div className="balloon-cluster left" aria-hidden="true">
        <div className="balloon-item balloon-left-1">
          <EmeraldBalloon idSuffix="l1" stringVariant="wave-left" />
        </div>
        <div className="balloon-item balloon-left-2">
          <GoldBalloon idSuffix="l2" stringVariant="curly-left" />
        </div>
        <div className="balloon-item balloon-left-3">
          <EmeraldBalloon idSuffix="l3" stringVariant="curly-center" />
        </div>
      </div>

      {/* Right Side Cluster */}
      <div className="balloon-cluster right" aria-hidden="true">
        <div className="balloon-item balloon-right-1">
          <EmeraldBalloon idSuffix="r1" stringVariant="curly-center" />
        </div>
        <div className="balloon-item balloon-right-2">
          <GoldBalloon idSuffix="r2" stringVariant="curly-right" />
        </div>
        <div className="balloon-item balloon-right-3">
          <EmeraldBalloon idSuffix="r3" stringVariant="curly-right" />
        </div>
      </div>
    </>
  );
}
