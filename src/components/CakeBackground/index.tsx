import * as s from './styles.css';

import { createPortal } from 'react-dom';
import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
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
  repeatCount,
  scale,
  tileHeight,
}: {
  pattern: CakePlacement[];
  align: 'left' | 'right';
  parallaxFactor: number;
  repeatCount: number;
  scale: number;
  tileHeight: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, HTMLDivElement>());
  const scaleRef = useRef(scale);
  const scrollYRef = useRef(0);

  useEffect(() => {
    scaleRef.current = scale;
    applyTransforms(scrollYRef.current, scale);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scale]);

  function applyTransforms(scrollY: number, currentScale: number) {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(0, ${(-scrollY * parallaxFactor) / currentScale}px, 0)`;
    }

    for (const [key, el] of itemRefs.current) {
      if (!el) continue;
      const placementId = key.split('-tile-')[0];
      const placement = pattern.find(p => p.id === placementId);

      if (placement?.parallaxFactor != null) {
        const factor = placement.parallaxFactor;
        const extraY = (-scrollY * (factor - parallaxFactor)) / currentScale;

        el.style.transform = `translateY(${extraY}px)`;
      }
    }
  }

  useLenis(lenis => {
    scrollYRef.current = lenis.scroll;
    applyTransforms(lenis.scroll, scaleRef.current);
  });

  return (
    <div className={align === 'left' ? s.columnLeft : s.columnRight}>
      <div
        className={align === 'left' ? s.columnScaleLeft : s.columnScaleRight}
        style={{ transform: `scale(${scale})` }}
      >
        <div
          ref={trackRef}
          className={s.columnTrack}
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
              }) => (
                <div
                  key={`${id}-${tileIndex}`}
                  ref={el => {
                    const key = `${id}-tile-${tileIndex}`;

                    if (cakeParallaxFactor != null) {
                      if (el) {
                        itemRefs.current.set(key, el);
                      }
                      else {
                        itemRefs.current.delete(key);
                      }
                    }
                  }}
                  className={s.cakeItem}
                  style={{
                    top: resolvePlacementTop(topPercent),
                    width: resolvePercent(widthPercent),
                    ...align === 'left'
                      ? { left: resolvePercent(xPercent) }
                      : { right: resolvePercent(xPercent) },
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
              ))}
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
        repeatCount={leftRepeatCount}
        scale={scale}
        tileHeight={leftTileHeight}
      />

      <CakeColumn
        pattern={RIGHT_COLUMN_PATTERN}
        align='right'
        parallaxFactor={PARALLAX.right}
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
