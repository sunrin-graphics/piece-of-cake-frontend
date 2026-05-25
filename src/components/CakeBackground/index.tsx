import * as s from './styles.css';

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
                parallaxFactor: cakeParallaxFactor,
              }) => {
                const factor = cakeParallaxFactor ?? parallaxFactor;
                const extraY = (-scrollY * (factor - parallaxFactor)) / scale;

                return (
                  <div
                    key={`${id}-${tileIndex}`}
                    className={s.cakeItem}
                    style={{
                      top: resolvePlacementTop(topPercent),
                      width: resolvePercent(widthPercent),
                      ...align === 'left'
                        ? { left: resolvePercent(xPercent) }
                        : { right: resolvePercent(xPercent) },
                      transform: `translateY(${extraY}px)`,
                    }}
                  >
                    <div
                      style={{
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
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CakeBackgroundLayer({ className }: {
  className?: string;
}) {
  const {
    scrollY,
    scale,
    leftRepeatCount,
    rightRepeatCount,
    leftTileHeight,
    rightTileHeight,
  } = useCakeBackgroundState();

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
  className?: string;
};

export function CakeBackground({ className }: CakeBackgroundProps) {
  return createPortal((
    <div
      aria-hidden
      className={joinClassNames(s.fixed, className)}
    >
      <CakeBackgroundLayer className={s.layer} />
    </div>
  ), document.body);
}
