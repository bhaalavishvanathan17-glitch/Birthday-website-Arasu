import React from 'react';
import { OutlinedGoldHeart } from './Header';

export default function Footer({ text }) {
  return (
    <footer className="bottom-footer">
      <div className="footer-divider" aria-hidden="true">
        <span className="footer-line" />
        <span className="footer-heart-solid">♥</span>
        <span className="footer-line right" />
      </div>
      <p className="footer-text">
        <span>{text}</span>
        <OutlinedGoldHeart size={15} />
      </p>
    </footer>
  );
}
