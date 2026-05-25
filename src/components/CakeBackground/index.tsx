import * as s from './styles.css';

import { type CSSProperties, type ReactNode, useRef } from 'react';
import { createPortal } from 'react-dom';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import {
  type CakePlacement,
  LEFT_COLUMN_PATTERN,
  PARALLAX,
  resolveCakeInnerTransform,
  resolvePercent,
  resolvePlacementTop,
  RIGHT_COLUMN_PATTERN,
} from './config';
import { useCakeBackgroundState } from './useCakeBackgroundState';
import { useElementHeight } from './useElementHeight';

function CakeColumn({
  pattern,
  align,
  parallaxFactor,
  scrollY,
  repeatCount,
  scale,
  tileHeight,
}: {
  pattern: CakePlacement[];
  align: 'left' | 'right';
  parallaxFactor: number;
  scrollY: number;
  repeatCount: number;
  scale: number;
  tileHeight: number;
}) {
  return (
    <div className={align === 'left' ? s.columnLeft : s.columnRight}>
      <div
        className={align === 'left' ? s.columnScaleLeft : s.columnScaleRight}
        style={{ transform: `scale(${scale})` }}
      >
        <div
          className={s.columnTrack}
          style={{ transform: `translate3d(0, ${(-scrollY * parallaxFactor) / scale}px, 0)` }}
        >
          {Array.from({ length: repeatCount }, (_, tileIndex) => (
            <div
              key={tileIndex}
              className={s.tile}
              style={{ height: tileHeight }}
            >
              {pattern.map(({
                id,
                Cake,
                widthPercent,
                topPercent,
                xPercent,
                rotate,
                flip,
                offsetTopPercent,
              }) => (
                <div
                  key={`${id}-${tileIndex}`}
                  className={s.cakeItem}
                  style={{
                    top: resolvePlacementTop(topPercent),
                    width: resolvePercent(widthPercent),
                    ...align === 'left'
                      ? { left: resolvePercent(xPercent) }
                      : { right: resolvePercent(xPercent) },
                    transform: `rotate(${rotate}deg)`,
                    transformOrigin: align === 'left' ? 'top left' : 'top right',
                  }}
                >
                  <Cake
                    style={{
                      display: 'block',
                      width: '100%',
                      height: 'auto',
                      transform: resolveCakeInnerTransform({
                        offsetTopPercent,
                        flip,
                      }),
                    }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CakeBackgroundLayer({
  className,
  trackHeight,
  parallax = true,
}: {
  className?: string;
  trackHeight?: number;
  parallax?: boolean;
}) {
  const {
    scrollY,
    scale,
    leftRepeatCount,
    rightRepeatCount,
    leftTileHeight,
    rightTileHeight,
  } = useCakeBackgroundState({ trackHeight, parallax });

  return (
    <div
      aria-hidden
      className={className}
    >
      <CakeColumn
        pattern={LEFT_COLUMN_PATTERN}
        align='left'
        parallaxFactor={PARALLAX.left}
        scrollY={scrollY}
        repeatCount={leftRepeatCount}
        scale={scale}
        tileHeight={leftTileHeight}
      />

      <CakeColumn
        pattern={RIGHT_COLUMN_PATTERN}
        align='right'
        parallaxFactor={PARALLAX.right}
        scrollY={scrollY}
        repeatCount={rightRepeatCount}
        scale={scale}
        tileHeight={rightTileHeight}
      />
    </div>
  );
}

type CakeBackgroundProps = {
  /** viewport fixed layer (portal) vs contained in parent */
  fixed?: boolean;
  /** fixed layer cake start offset (px) */
  offsetTop?: number;
  trackHeight?: number;
  parallax?: boolean;
  className?: string;
};

export function CakeBackground({
  fixed = true,
  offsetTop = 0,
  trackHeight,
  parallax,
  className,
}: CakeBackgroundProps) {
  const enableParallax = parallax ?? fixed;

  const layer = (
    <div
      aria-hidden
      className={joinClassNames(fixed ? s.fixed : s.contained, className)}
    >
      <div
        className={s.layerWrap}
        style={fixed && offsetTop > 0 ? { top: offsetTop } : undefined}
      >
        <CakeBackgroundLayer
          trackHeight={fixed ? undefined : trackHeight}
          parallax={enableParallax}
          className={s.layer}
        />
      </div>
    </div>
  );

  if (fixed) {
    return createPortal(layer, document.body);
  }

  return layer;
}

type HeroBackgroundProps = {
  children: ReactNode;
  rounded?: number;
  overlay?: string;
  minHeight?: number | string;
  className?: string;
  style?: CSSProperties;
};

export function HeroBackground({
  children,
  rounded = 24,
  overlay,
  minHeight,
  className,
  style,
}: HeroBackgroundProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const frameHeight = useElementHeight(frameRef);

  return (
    <div
      ref={frameRef}
      className={joinClassNames(s.heroFrame, className)}
      style={{
        borderRadius: rounded,
        clipPath: `inset(0 round ${rounded}px)`,
        minHeight,
        ...style,
      }}
    >
      <CakeBackground
        fixed={false}
        trackHeight={frameHeight}
        parallax={false}
      />

      {overlay != null && (
        <div
          className={s.heroTint}
          style={{ backgroundColor: overlay }}
        />
      )}

      <div className={s.heroContent}>
        {children}
      </div>
    </div>
  );
}
