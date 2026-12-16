import React from 'react';
import { ArrowRight } from 'lucide-react';

function GoldenGiftIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="giftGold" x1="4" y1="4" x2="24" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="50%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#D69E2E" />
        </linearGradient>
      </defs>
      {/* Ribbon loops */}
      <path
        d="M14 9C11.5 9 8.5 7.4 8.5 5.4C8.5 3.9 9.8 3 11.2 3C12.8 3 13.7 5.2 14 9Z"
        stroke="url(#giftGold)"
        strokeWidth="2"
        fill="rgba(255,233,154,0.22)"
      />
      <path
        d="M14 9C16.5 9 19.5 7.4 19.5 5.4C19.5 3.9 18.2 3 16.8 3C15.2 3 14.3 5.2 14 9Z"
        stroke="url(#giftGold)"
        strokeWidth="2"
        fill="rgba(255,233,154,0.22)"
      />
      {/* Box lid */}
      <rect x="3.5" y="9" width="21" height="4.5" rx="1.4" fill="url(#giftGold)" />
      {/* Box base left & right */}
      <path
        d="M5 14.8H12.7V23.5C12.7 24.3 12 25 11.2 25H6.5C5.7 25 5 24.3 5 23.5V14.8Z"
        fill="url(#giftGold)"
      />
      <path
        d="M15.3 14.8H23V23.5C23 24.3 22.3 25 21.5 25H16.8C16 25 15.3 24.3 15.3 23.5V14.8Z"
        fill="url(#giftGold)"
      />
    </svg>
  );
}

export default function SurpriseButton({ label, onClick }) {
  return (
    <div className="surprise-btn-wrap">
      <button type="button" className="surprise-btn" onClick={onClick}>
        <GoldenGiftIcon />
        <span>{label}</span>
        <ArrowRight size={20} strokeWidth={2} className="surprise-btn-arrow" />
      </button>
    </div>
  );
}
