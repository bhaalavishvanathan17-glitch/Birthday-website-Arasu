/**
 * Central Personalization Configuration
 * -------------------------------------
 * Edit the values below to customize the entire birthday website
 * without changing any component files.
 */

// Default target: 7 days from initial load if you want to see a live ticking countdown,
// or replace with an exact ISO date string like "2026-12-25T00:00:00".
const DEFAULT_UPCOMING_DATE = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000 + 24 * 60 * 1000 + 45 * 1000).toISOString();

export const BIRTHDAY_CONFIG = {
  // Recipient's name (shown inside the personalized surprise modal)
  recipientName: 'Arasu',

  // Target birthday date & time (ISO 8601 format, e.g. "2026-12-25T00:00:00")
  // Tip: Set to a past date or current time to preview the "It's Time!" celebration state.
  birthdayDate: DEFAULT_UPCOMING_DATE,

  // Top-left corner greeting
  topLeftGreeting: 'To My Special Friend',

  // Main birthday heading (split into warm white + glowing emerald green)
  headingPrefix: 'Happy Birthday!',
  headingHighlight: 'Soda pottii ✨',

  // Handwritten subtitle below the main heading
  subtitle: 'May all your dreams come true...',

  // Countdown completion message (shown when timer reaches 00:00:00:00)
  countdownCompleteText: 'Happy Birthday! Today is Your Day!',

  // Surprise button label
  surpriseButtonText: 'A Little Surprise for You',

  // Personalized surprise modal content
  surpriseBadge: 'A Special Birthday Wish',
  surpriseTitle: 'Happy Birthday, Arasu!',
  surpriseMessage:
    'Wishing you a year filled with unforgettable moments, boundless joy, radiant health, and every success your heart desires. Thank you for bringing so much warmth and light into the lives of everyone around you.',
  surpriseWish:
    'May every candle you blow out today turn into a bright dream coming true tomorrow, and may happiness follow you in every step you take.',
  surpriseSignature: 'With warmest wishes & endless celebration',

  // Bottom footer message
  footerText: 'STAY HAPPY ALWAYS',

  // Local background music file path (inside public/)
  musicPath: '/assets/birthday-music.m4a',
  musicTitle: 'Birthday Celebration Melody',
};
