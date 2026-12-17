import React from 'react';
import { OutlinedGoldHeart } from './Header';

export default function BirthdayHeading({ prefix, highlight, nickname, subtitle }) {
  return (
    <div className="heading-section">
      {/* Top-center heart decoration */}
      <div className="top-divider" aria-hidden="true">
        <span className="divider-line" />
        <OutlinedGoldHeart size={22} className="top-divider-heart" />
        <span className="divider-line right" />
      </div>

      {/* Main Happy Birthday Heading */}
      <div className="heading-wrapper">
        <h1 className="main-heading">
          <span className="heading-happy">{prefix}</span>
          <span className="heading-birthday-wrap">
            <span className="heading-birthday">{highlight}</span>
            <svg
              className="heading-swoosh"
              viewBox="0 0 340 24"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M6 17C85 5 210 2 332 13C232 8 106 10 6 17Z"
                fill="url(#swooshGold)"
              />
              <defs>
                <linearGradient id="swooshGold" x1="6" y1="12" x2="332" y2="12" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFE99A" stopOpacity="0.15" />
                  <stop offset="30%" stopColor="#FFD75A" stopOpacity="0.95" />
                  <stop offset="68%" stopColor="#FFF1B8" stopOpacity="1" />
                  <stop offset="100%" stopColor="#FFD75A" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <OutlinedGoldHeart size={36} className="heading-heart-svg" />
        </h1>
      </div>

      {/* Highlighted Nickname / Special Word */}
      {nickname && (
        <div className="nickname-highlight-wrap">
          <span className="nickname-highlight">{nickname}</span>
        </div>
      )}

      {/* Subtitle */}
      <p className="birthday-subtitle">
        <span>{subtitle}</span>
        <OutlinedGoldHeart size={16} />
      </p>
    </div>
  );
}
