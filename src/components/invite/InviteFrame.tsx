import * as s from './styles.css';

import clsx from 'clsx';
import type { ReactNode } from 'react';

type InviteFrameProps = {
  children: ReactNode;
  variant?: 'logo' | 'content';
  className?: string;
};

export function InviteFrame({
  children,
  variant = 'content',
  className,
}: InviteFrameProps) {
  return (
    <div className={clsx(s.frame, className)}>
      <div className={variant === 'logo' ? s.frameInnerLogo : s.frameInner}>
        {children}
      </div>
    </div>
  );
}
