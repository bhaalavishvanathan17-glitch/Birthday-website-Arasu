import React, { useState } from 'react';
import { BIRTHDAY_CONFIG } from './config';
import AtmosphereDecor from './components/AtmosphereDecor';
import Balloons from './components/Balloons';
import Header from './components/Header';
import BirthdayHeading from './components/BirthdayHeading';
import BirthdayCake from './components/BirthdayCake';
import Countdown from './components/Countdown';
import SurpriseButton from './components/SurpriseButton';
import Footer from './components/Footer';
import SurpriseModal from './components/SurpriseModal';

export default function App() {
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);

  return (
    <main className="birthday-stage">
      {/* Surrounding atmosphere: fireworks, falling flowers, leaves, fairy lights, roses, confetti, particles, floor */}
      <AtmosphereDecor fireworksBoost={isSurpriseOpen} />

      {/* Left & Right 3D Glossy Emerald & Gold Balloons */}
      <Balloons />

      {/* Top Greeting & Music Toggle */}
      <Header
        greeting={BIRTHDAY_CONFIG.topLeftGreeting}
        musicEnabled={BIRTHDAY_CONFIG.musicEnabled}
        musicPath={BIRTHDAY_CONFIG.musicPath}
        musicTitle={BIRTHDAY_CONFIG.musicTitle}
      />

      {/* Central Celebration Focal Stack */}
      <div className="center-content">
        <BirthdayHeading
          prefix={BIRTHDAY_CONFIG.headingPrefix}
          highlight={BIRTHDAY_CONFIG.headingHighlight}
          nickname={BIRTHDAY_CONFIG.nicknameHighlight}
          subtitle={BIRTHDAY_CONFIG.subtitle}
        />

        <BirthdayCake />

        {BIRTHDAY_CONFIG.showCountdown && (
          <Countdown
            targetDate={BIRTHDAY_CONFIG.birthdayDate}
            completeMessage={BIRTHDAY_CONFIG.countdownCompleteText}
          />
        )}

        <SurpriseButton
          label={BIRTHDAY_CONFIG.surpriseButtonText}
          onClick={() => setIsSurpriseOpen(true)}
        />
      </div>

      {/* Bottom Heart Divider & Message */}
      <Footer text={BIRTHDAY_CONFIG.footerText} />

      {/* Interactive Surprise Modal */}
      <SurpriseModal
        isOpen={isSurpriseOpen}
        onClose={() => setIsSurpriseOpen(false)}
        badge={BIRTHDAY_CONFIG.surpriseBadge}
        title={BIRTHDAY_CONFIG.surpriseTitle}
        message={BIRTHDAY_CONFIG.surpriseMessage}
        wish={BIRTHDAY_CONFIG.surpriseWish}
        signature={BIRTHDAY_CONFIG.surpriseSignature}
      />
    </main>
  );
}
