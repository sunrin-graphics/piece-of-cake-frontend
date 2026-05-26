import * as s from './styles.css';

import { useEffect, useState } from 'react';
import { Typography } from '@/components/ui/Typography';
import { EXHIBITION_OPEN_DATE } from '@/constants/exhibition';

const OPEN_TIMESTAMP = EXHIBITION_OPEN_DATE.getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft | null {
  const diff = OPEN_TIMESTAMP - Date.now();

  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calcTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = calcTimeLeft();

      setTimeLeft(next);

      if (!next) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) return null;

  const label = timeLeft.days > 0
    ? `${timeLeft.days}일 ${pad(timeLeft.hours)}:${pad(timeLeft.minutes)}:${pad(timeLeft.seconds)}`
    : `${pad(timeLeft.hours)}:${pad(timeLeft.minutes)}:${pad(timeLeft.seconds)}`;

  return (
    <div className={s.container}>
      <Typography
        variant='title.bigger'
        color='inherit'
      >
        전시 오픈까지 {label}
      </Typography>
    </div>
  );
}
