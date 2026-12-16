import React from 'react';

const CANDLE_POSITIONS = [
  { x: 112, cls: 'f1' },
  { x: 141, cls: 'f2' },
  { x: 170, cls: 'f3' },
  { x: 199, cls: 'f4' },
  { x: 228, cls: 'f5' },
];

const PEARL_XS = [68, 84, 100, 116, 132, 148, 164, 180, 196, 212, 228, 244, 260, 274];

const CREAM_SWIRL_XS = [80, 105, 131, 157, 183, 209, 235, 260];

export default function BirthdayCake() {
  return (
    <div className="cake-section" aria-label="Birthday cake with five lit candles">
      <div className="cake-aura" aria-hidden="true" />
      <svg
        viewBox="0 0 340 230"
        fill="none"
        className="cake-svg"
        role="img"
        aria-label="Cream birthday cake with dark emerald dripping icing, golden pearls, five glowing candles, and white roses"
      >
        <defs>
          {/* Cream Cake Body Gradient */}
          <linearGradient id="cakeCream" x1="55" y1="100" x2="285" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6C299" />
            <stop offset="18%" stopColor="#F4E7C8" />
            <stop offset="50%" stopColor="#FFF7E2" />
            <stop offset="82%" stopColor="#EFE0BD" />
            <stop offset="100%" stopColor="#BA9F70" />
          </linearGradient>

          {/* Top Cream Rim */}
          <linearGradient id="cakeTopSurface" x1="55" y1="90" x2="285" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9D8B2" />
            <stop offset="50%" stopColor="#FFF9EB" />
            <stop offset="100%" stopColor="#DFCA9D" />
          </linearGradient>

          {/* Dark Emerald Chocolate Drip */}
          <linearGradient id="emeraldDrip" x1="170" y1="88" x2="170" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B6627" />
            <stop offset="45%" stopColor="#093B14" />
            <stop offset="100%" stopColor="#021D08" />
          </linearGradient>

          {/* Golden Pearl */}
          <radialGradient id="goldPearl" cx="35%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFBE2" />
            <stop offset="35%" stopColor="#FFD866" />
            <stop offset="80%" stopColor="#C48414" />
            <stop offset="100%" stopColor="#704704" />
          </radialGradient>

          {/* Golden Cake Plate */}
          <linearGradient id="cakePlate" x1="35" y1="196" x2="305" y2="196" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5C3B07" />
            <stop offset="24%" stopColor="#D9A12B" />
            <stop offset="50%" stopColor="#FFF0B0" />
            <stop offset="76%" stopColor="#C88D1B" />
            <stop offset="100%" stopColor="#4A2E04" />
          </linearGradient>

          {/* Candle Flame Glow */}
          <radialGradient id="flameHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF8D2" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#FFD152" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF9B12" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="flameBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#FFE47A" />
            <stop offset="100%" stopColor="#FF8811" />
          </linearGradient>

          <linearGradient id="candleBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8F6312" />
            <stop offset="35%" stopColor="#FFE68C" />
            <stop offset="68%" stopColor="#F5C542" />
            <stop offset="100%" stopColor="#7A520B" />
          </linearGradient>

          <linearGradient id="cakeFoliage" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B9136" />
            <stop offset="100%" stopColor="#072D0D" />
          </linearGradient>
        </defs>

        {/* Ground Shadow under plate */}
        <ellipse cx="170" cy="204" rx="135" ry="14" fill="rgba(0, 0, 0, 0.7)" />

        {/* Left & Right Cake Floral Clusters (Behind Cake Edges) */}
        <g transform="translate(18, 134)">
          <path d="M24 52 C4 34, 2 14, 16 10 C32 18, 36 36, 24 52 Z" fill="url(#cakeFoliage)" />
          <path d="M36 56 C10 54, -4 40, 4 28 C22 28, 36 40, 36 56 Z" fill="url(#cakeFoliage)" />
          {/* Baby's breath */}
          <circle cx="18" cy="14" r="3" fill="#FFF8E3" />
          <circle cx="28" cy="8" r="2.6" fill="#FFF8E3" />
          <circle cx="10" cy="24" r="2.6" fill="#FFF8E3" />
          <circle cx="38" cy="16" r="2.5" fill="#FFF8E3" />
          {/* White Rose */}
          <circle cx="34" cy="46" r="16" fill="#EDE1C4" />
          <circle cx="34" cy="44" r="12" fill="#FFF9EA" />
          <path d="M27 44 C29 37, 39 37, 40 44 C40 49, 31 50, 29 45" stroke="#C7AD74" strokeWidth="1.3" fill="none" />
        </g>

        <g transform="translate(274, 134)">
          <path d="M24 52 C44 34, 46 14, 32 10 C16 18, 12 36, 24 52 Z" fill="url(#cakeFoliage)" />
          <path d="M12 56 C38 54, 52 40, 44 28 C26 28, 12 40, 12 56 Z" fill="url(#cakeFoliage)" />
          <circle cx="30" cy="14" r="3" fill="#FFF8E3" />
          <circle cx="20" cy="8" r="2.6" fill="#FFF8E3" />
          <circle cx="38" cy="24" r="2.6" fill="#FFF8E3" />
          <circle cx="10" cy="16" r="2.5" fill="#FFF8E3" />
          <circle cx="14" cy="46" r="16" fill="#EDE1C4" />
          <circle cx="14" cy="44" r="12" fill="#FFF9EA" />
          <path d="M8 44 C10 37, 20 37, 21 44 C21 49, 12 50, 10 45" stroke="#C7AD74" strokeWidth="1.3" fill="none" />
        </g>

        {/* Golden Cake Plate */}
        <ellipse cx="170" cy="196" rx="126" ry="12" fill="url(#cakePlate)" />
        <ellipse cx="170" cy="193" rx="120" ry="8" fill="#1E1404" opacity="0.45" />

        {/* Cream Cake Cylinder Body */}
        <path
          d="M58 102 L58 186 C58 197, 282 197, 282 186 L282 102 Z"
          fill="url(#cakeCream)"
        />

        {/* Cake Top Ellipse */}
        <ellipse cx="170" cy="102" rx="112" ry="15" fill="url(#cakeTopSurface)" />

        {/* Dark Emerald Green Dripping Chocolate Icing */}
        <path
          d="M58 102
             C58 91, 282 91, 282 102
             L282 128
             C278 136, 272 136, 269 124
             C267 116, 261 116, 258 128
             C255 144, 246 144, 243 124
             C240 113, 232 114, 228 132
             C224 150, 213 148, 210 125
             C207 114, 198 114, 194 128
             C190 140, 181 139, 178 122
             C175 112, 166 112, 162 128
             C158 144, 148 143, 145 123
             C142 113, 132 113, 128 131
             C124 148, 114 146, 111 124
             C108 114, 98 114, 94 127
             C90 139, 80 138, 77 123
             C74 114, 64 115, 61 126
             C59 131, 58 129, 58 122 Z"
          fill="url(#emeraldDrip)"
        />
        {/* Specular gloss highlights on the icing drips */}
        <path
          d="M72 112 Q84 115 86 128 M116 115 Q121 122 120 136 M152 116 Q155 125 154 134 M218 117 Q221 126 220 138 M249 116 Q252 124 251 134"
          stroke="rgba(130, 255, 145, 0.36)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Piped White Cream Swirls on Top */}
        {CREAM_SWIRL_XS.map((cx, i) => (
          <g key={i} transform={`translate(${cx}, 96)`}>
            <ellipse cx="0" cy="4" rx="11.5" ry="6.5" fill="#EDE0BF" />
            <ellipse cx="0" cy="1" rx="9" ry="5.5" fill="#FFFDF4" />
            <path d="M-4 -1 Q0 -9 5 -1" fill="#FFFDF6" />
          </g>
        ))}

        {/* Golden Decorative Pearls Around Base */}
        {PEARL_XS.map((px, i) => (
          <circle
            key={i}
            cx={px}
            cy={189 + (i === 0 || i === PEARL_XS.length - 1 ? -2 : 0)}
            r="5.2"
            fill="url(#goldPearl)"
          />
        ))}

        {/* Five Gold-and-Green Striped Candles */}
        {CANDLE_POSITIONS.map((c, idx) => (
          <g key={idx}>
            {/* Candle Stick */}
            <rect
              x={c.x - 4}
              y={52}
              width="8"
              height="44"
              rx="2.5"
              fill="url(#candleBody)"
            />
            {/* Diagonal Green Stripes */}
            <path
              d={`M${c.x - 4} 61 L${c.x + 4} 57 M${c.x - 4} 70 L${c.x + 4} 66 M${c.x - 4} 79 L${c.x + 4} 75 M${c.x - 4} 88 L${c.x + 4} 84`}
              stroke="#0B5E1C"
              strokeWidth="2.5"
            />
            {/* Wick */}
            <line x1={c.x} y1={52} x2={c.x} y2={46} stroke="#2B1B05" strokeWidth="1.5" strokeLinecap="round" />

            {/* Soft Golden Halo */}
            <circle cx={c.x} cy={34} r="22" fill="url(#flameHalo)" className="candle-halo" />

            {/* Flickering Flame */}
            <g className={`candle-flame-group ${c.cls}`}>
              <path
                d={`M${c.x} 16 C${c.x + 6} 26, ${c.x + 6} 39, ${c.x} 46 C${c.x - 6} 39, ${c.x - 6} 26, ${c.x} 16 Z`}
                fill="url(#flameBody)"
              />
              <path
                d={`M${c.x} 26 C${c.x + 3} 31, ${c.x + 3} 39, ${c.x} 43 C${c.x - 3} 39, ${c.x - 3} 31, ${c.x} 26 Z`}
                fill="#FFFFFF"
                opacity="0.92"
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
