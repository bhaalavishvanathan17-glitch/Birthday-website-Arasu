import React from 'react';
import MusicControl from './MusicControl';

export function OutlinedGoldHeart({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 30"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 27.2C15.5 26.8 3.5 18.6 3.5 10.1C3.5 6.1 6.7 3 10.6 3C13.1 3 15 4.3 16 6.1C17 4.3 18.9 3 21.4 3C25.3 3 28.5 6.1 28.5 10.1C28.5 18.6 16.5 26.8 16 27.2Z"
        stroke="url(#goldHeartStroke)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="goldHeartStroke" x1="3" y1="3" x2="29" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2BA" />
          <stop offset="50%" stopColor="#FFD75A" />
          <stop offset="100%" stopColor="#E0A92D" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Header({ greeting, musicEnabled = true, musicPath, musicTitle }) {
  return (
    <header className="top-header">
      <div className="top-left-greeting">
        <OutlinedGoldHeart size={15} className="greeting-heart" />
        <span>{greeting}</span>
        <OutlinedGoldHeart size={15} className="greeting-heart" />
      </div>
      {musicEnabled && <MusicControl musicPath={musicPath} musicTitle={musicTitle} />}
    </header>
  );
}
