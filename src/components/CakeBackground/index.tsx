import * as s from './styles.css';

import { useLenis } from 'lenis/react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import {
  type CakePlacement,
  PARALLAX,
  resolveCakeInnerTransform,
  resolvePercent,
  resolvePlacementTop,
} from './config';
import { useCakeBackgroundState } from './useCakeBackgroundState';

function CakeColumn({
  pattern,
  align,
  parallaxFactor,
  repeatCount,
  scale,
  tileHeight,
  parallax,
  parallaxScrollOffset,
}: {
  pattern: CakePlacement[];
  align: 'left' | 'right';
  parallaxFactor: number;
  repeatCount: number;
  scale: number;
  tileHeight: number;
  parallax: boolean;
  parallaxScrollOffset?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, HTMLDivElement>);
  const scaleRef = useRef(scale);
  const scrollYRef = useRef(0);

  useEffect(() => {
    scaleRef.current = scale;

    applyTransforms(parallax ? scrollYRef.current : 0, scale);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    scale, parallax, parallaxScrollOffset,
  ]);

  function resolveScrollY(scrollY: number) {
    if (!parallax) return 0;

    if (parallaxScrollOffset == null) return scrollY;

    return Math.max(0, scrollY - parallaxScrollOffset);
  }

  function applyTransforms(scrollY: number, currentScale: number) {
    const effectiveScrollY = resolveScrollY(scrollY);

    if (trackRef.current) {
      trackRef.current.style.transform = parallax
        ? `translate3d(0, ${(-effectiveScrollY * parallaxFactor) / currentScale}px, 0)`
        : 'none';
    }

    for (const [key, el] of itemRefs.current) {
      if (!el) continue;

      const placementId = key.split('-tile-')[0];
      const placement = pattern.find(p => p.id === placementId);

      if (placement?.parallaxFactor != null) {
        const factor = placement.parallaxFactor;

        const extraY = parallax
          ? (-effectiveScrollY * (factor - parallaxFactor)) / currentScale
          : 0;

        el.style.transform = extraY === 0 ? 'none' : `translateY(${extraY}px)`;
      }
    }
  }

  useLenis(lenis => {
    if (!parallax) return;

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
                      } else {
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

function CakeBackgroundLayer({
  className,
  clipTop,
  fillHeight,
  parallax = true,
  parallaxScrollOffset,
}: {
  className?: string;
  clipTop?: number;
  fillHeight?: number;
  parallax?: boolean;
  parallaxScrollOffset?: number;
}) {
  const {
    scale,
    leftPattern,
    rightPattern,
    leftRepeatCount,
    rightRepeatCount,
    leftTileHeight,
    rightTileHeight,
  } = useCakeBackgroundState({
    fillHeight,
    parallax,
  });

  return (
    <div
      aria-hidden
      className={className}
      style={clipTop != null && clipTop > 0
        ? { clipPath: `inset(${clipTop}px 0 0 0)` }
        : undefined}
    >
      <CakeColumn
        pattern={leftPattern}
        align='left'
        parallaxFactor={PARALLAX.left}
        repeatCount={leftRepeatCount}
        scale={scale}
        tileHeight={leftTileHeight}
        parallax={parallax}
        parallaxScrollOffset={parallaxScrollOffset}
      />

      <CakeColumn
        pattern={rightPattern}
        align='right'
        parallaxFactor={PARALLAX.right}
        repeatCount={rightRepeatCount}
        scale={scale}
        tileHeight={rightTileHeight}
        parallax={parallax}
        parallaxScrollOffset={parallaxScrollOffset}
      />
    </div>
  );
}

type CakeBackgroundProps = {
  className?: string;

  /** viewport 기준 Hero 박스 하단 — 이 위쪽 케이크는 clip */
  clipTop?: number;
  fillHeight?: number;
  parallax?: boolean;

  /** document 기준 Hero 박스 하단 — 이 스크롤 전까지 패럴랙스 0 */
  parallaxScrollOffset?: number;
  placement?: 'absolute' | 'fixed';
};

export function CakeBackground({
  className,
  clipTop,
  fillHeight,
  parallax = true,
  parallaxScrollOffset,
  placement = 'fixed',
}: CakeBackgroundProps) {
  const content = (
    <div
      aria-hidden
      className={joinClassNames(placement === 'fixed' ? s.fixed : s.absolute, className)}
    >
      <CakeBackgroundLayer
        className={s.layer}
        clipTop={clipTop}
        fillHeight={fillHeight}
        parallax={parallax}
        parallaxScrollOffset={parallaxScrollOffset}
      />
    </div>
  );

  if (placement === 'fixed') {
    return createPortal(content, document.body);
  }

  return content;
}
