# Premium Animated Birthday Surprise Website

A luxury emerald-green, black, and gold interactive birthday celebration website built with React and Vite.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Personalization

All customizable content lives in `src/config.js` (`BIRTHDAY_CONFIG`):

- `recipientName`: Recipient's name
- `birthdayDate`: ISO 8601 target date & time (e.g. `"2027-01-05T00:00:00"`)
- `showCountdown`: Toggle countdown display (`true` / `false`)
- `topLeftGreeting`: Top-left greeting text
- `headingPrefix` / `headingHighlight`: Main cursive heading words
- `nicknameHighlight`: Highlighted nickname/special text below the main heading
- `subtitle`: Handwritten subtitle below the heading
- `countdownCompleteText`: Celebration message shown when the timer reaches zero
- `surpriseButtonText`: Label on the glowing surprise button
- `surpriseBadge` / `surpriseTitle` / `surpriseMessage` / `surpriseWish` / `surpriseSignature`: Personalized content inside the surprise reveal modal (supports Tamil & Unicode)
- `footerText`: Bottom uppercase letter-spaced message
- `musicEnabled` / `musicPath` / `musicTitle`: Background music toggle and audio file under `public/assets/`
