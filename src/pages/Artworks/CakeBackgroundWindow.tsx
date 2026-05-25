import * as s from './background.css';

import { type CSSProperties, type ReactNode, type RefObject, useRef } from 'react';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import { CakeBackgroundLayer } from './background';
import { useElementViewportOffset } from './useElementViewportOffset';
import { useViewportHeight } from './useParallaxScroll';

type CakeBackgroundWindowProps = {
  children: ReactNode;
  rounded?: number;
  overlay?: string;
  className?: string;
  style?: CSSProperties;
};

function CakeBackgroundWindowFrame({
  frameRef,
  rounded,
  overlay,
  className,
  style,
  children,
}: Omit<CakeBackgroundWindowProps, 'children'> & {
  frameRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  const offset = useElementViewportOffset(frameRef);
  const viewportHeight = useViewportHeight();

  return (
    <div
      ref={frameRef}
      className={joinClassNames(s.windowFrame, className)}
      style={{
        borderRadius: rounded,
        ...style,
      }}
    >
      <CakeBackgroundLayer
        className={s.windowBackground}
        style={{
          top: -offset.top,
          left: -offset.left,
          height: viewportHeight,
        }}
      />

      {overlay != null && (
        <div
          className={s.windowOverlay}
          style={{ backgroundColor: overlay }}
        />
      )}

      <div className={s.windowContent}>
        {children}
      </div>
    </div>
  );
}

export function CakeBackgroundWindow({
  children,
  rounded = 24,
  overlay,
  className,
  style,
}: CakeBackgroundWindowProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <CakeBackgroundWindowFrame
      frameRef={frameRef}
      rounded={rounded}
      overlay={overlay}
      className={className}
      style={style}
    >
      {children}
    </CakeBackgroundWindowFrame>
  );
}
