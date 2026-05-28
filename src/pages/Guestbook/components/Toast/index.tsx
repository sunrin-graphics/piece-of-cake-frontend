import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { Typography } from '@/components/ui/Typography';

const CLOSE_DURATION_MS = 220;

type ToastPhase = 'hidden' | 'shown' | 'closing';

interface GuestbookToastProps {
  visible: boolean;
}

export function GuestbookToast({ visible }: GuestbookToastProps) {
  const [phase, setPhase] = useState<ToastPhase>(visible ? 'shown' : 'hidden');

  if (visible && phase === 'hidden') {
    setPhase('shown');
  } else if (!visible && phase === 'shown') {
    setPhase('closing');
  }

  useEffect(() => {
    if (phase !== 'closing') return;

    const timer = window.setTimeout(() => {
      setPhase('hidden');
    }, CLOSE_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase]);

  if (phase === 'hidden') {
    return null;
  }

  return (
    <div
      className={clsx(s.toast, phase === 'closing' && s.toastClosing)}
      role='status'
    >
      <Typography
        variant='body.default'
        color={colorVars.static.white}
      >
        방명록 등록이 완료되었습니다.
      </Typography>
    </div>
  );
}
