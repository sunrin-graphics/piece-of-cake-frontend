import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { Typography } from '@/components/ui/Typography';

const CLOSE_DURATION_MS = 220;

interface GuestbookToastProps {
  visible: boolean;
}

export function GuestbookToast({ visible }: GuestbookToastProps) {
  const [mounted, setMounted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (visible) {
      setMounted(true);

      setIsClosing(false);

      return;
    }

    if (!mounted) {
      return;
    }

    setIsClosing(true);

    const timer = window.setTimeout(() => {
      setMounted(false);

      setIsClosing(false);
    }, CLOSE_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [visible, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      className={clsx(s.toast, isClosing && s.toastClosing)}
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
