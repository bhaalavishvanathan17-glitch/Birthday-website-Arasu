import React, { useEffect, useState } from 'react';

function getRemainingTime(targetDateStr) {
  const targetMs = new Date(targetDateStr).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

function padTwo(num) {
  return String(num).padStart(2, '0');
}

export default function Countdown({ targetDate, completeMessage }) {
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(targetDate));

  useEffect(() => {
    setTimeLeft(getRemainingTime(targetDate));
    const timer = window.setInterval(() => {
      setTimeLeft(getRemainingTime(targetDate));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetDate]);

  const segments = [
    { label: 'Days', value: padTwo(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section className="countdown-wrapper" aria-label="Birthday countdown timer">
      <div className="countdown-pill" role="timer" aria-live="polite">
        {segments.map((seg) => (
          <div key={seg.label} className="countdown-cell">
            <span key={`${seg.label}-${seg.value}`} className="countdown-value tick-pop">
              {seg.value}
            </span>
            <span className="countdown-label">{seg.label}</span>
          </div>
        ))}
      </div>
      {timeLeft.isComplete && (
        <p className="countdown-complete-banner">{completeMessage}</p>
      )}
    </section>
  );
}
