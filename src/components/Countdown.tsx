import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_CONFIG.weddingDate.isoTarget).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.isPast) {
    return (
      <div className="paper-card rounded-sm px-6 py-10 text-center max-w-xl mx-auto">
        <p className="font-script-accent text-3xl text-blush-deep mb-2">Happily Ever After</p>
        <p className="font-editorial text-2xl text-charcoal">
          Thank you for celebrating Nidhi &amp; Keval’s wedding with us.
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="paper-card rounded-sm py-5 sm:py-7 px-3 text-center"
        >
          <span className="block font-editorial text-4xl sm:text-5xl text-charcoal tabular-nums leading-none">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="mt-2.5 block text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-charcoal-soft">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
};
