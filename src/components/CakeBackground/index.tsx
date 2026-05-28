import * as s from './styles.css';

import { useLenis } from 'lenis/react';
import {
  memo,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import {
  type CakePlacement,
  PARALLAX,
  resolveCakeInnerTransform,
  resolvePercent,
  resolvePlacementTop,
} from './config';
import { useCakeBackgroundState } from './useCakeBackgroundState';
import { useViewportWidth } from './useParallaxScroll';

function useDropDelays(pattern: CakePlacement[], repeatCount: number) {
  return useMemo(() => {
    const delays = new Map<string, number>;

    let index = 0;

    for (let tile = 0; tile < repeatCount; tile++) {
      for (const p of pattern) {
        const key = `${p.id}-${tile}`;
        const baseDelay = index * 0.08;
        const jitter = (Math.sin(index * 7.3) + 1) * 0.15;

        delays.set(key, baseDelay + jitter);

        index++;
      }
    }

    return delays;
  }, [pattern, repeatCount]);
}

function resolveCakeOpacity(parallaxFactor?: number): number {
  if (parallaxFactor == null || parallaxFactor <= 0.4) return 1;

  // 0.4 ~ 0.65 범위를 1.0 ~ 0.3으로 매핑
  const t = (parallaxFactor - 0.4) / 0.25;

  return Math.max(0.3, 1 - (t * 0.7));
}

const CakeColumn = memo(function CakeColumn({
  pattern,
  align,
  parallaxFactor,
  repeatCount,
  scale,
  tileHeight,
  parallax,
}: {
  pattern: CakePlacement[];
  align: 'left' | 'right';
  parallaxFactor: number;
  repeatCount: number;
  scale: number;
  tileHeight: number;
  parallax: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, HTMLDivElement>);
  const scaleRef = useRef(scale);
  const scrollYRef = useRef(0);
  const dropDelays = useDropDelays(pattern, repeatCount);
  const patternMapRef = useRef<Map<string, CakePlacement>>(new Map);

  useEffect(() => {
    const map = new Map<string, CakePlacement>;

    for (const p of pattern) {
      map.set(p.id, p);
    }

    patternMapRef.current = map;
  }, [pattern]);

  useEffect(() => {
    scaleRef.current = scale;

    applyTransforms(parallax ? scrollYRef.current : 0, scale);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scale, parallax]);

  function applyTransforms(scrollY: number, currentScale: number) {
    if (trackRef.current) {
      trackRef.current.style.transform = parallax
        ? `translate3d(0, ${(-scrollY * parallaxFactor) / currentScale}px, 0)`
        : 'none';
    }

    for (const [key, el] of itemRefs.current) {
      if (!el) continue;

      const placementId = key.split('-tile-')[0];
      const placement = patternMapRef.current.get(placementId);

      if (placement?.parallaxFactor != null) {
        const factor = placement.parallaxFactor;

        const extraY = parallax
          ? (-scrollY * (factor - parallaxFactor)) / currentScale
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
          style={!parallax ? { willChange: 'auto' } : undefined}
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
                  className={joinClassNames(s.cakeItem, parallax ? s.cakeItemAnimated : undefined)}
                  style={{
                    top: resolvePlacementTop(topPercent),
                    width: resolvePercent(widthPercent),
                    opacity: resolveCakeOpacity(cakeParallaxFactor),
                    animationDelay: `${dropDelays.get(`${id}-${tileIndex}`) ?? 0}s`,
                    willChange: parallax && cakeParallaxFactor != null ? 'transform' : 'auto',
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
                    <img
                      alt=''
                      aria-hidden
                      draggable={false}
                      loading='lazy'
                      src={Cake}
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
});

function CakeBackgroundLayer({
  className,
  fillHeight,
  parallax = true,
  style,
}: {
  className?: string;
  fillHeight?: number;
  parallax?: boolean;
  style?: React.CSSProperties;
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
    fillHeight, parallax,
  });

  return (
    <div
      aria-hidden
      className={className}
      style={style}
    >
      <CakeColumn
        pattern={leftPattern}
        align='left'
        parallaxFactor={PARALLAX.left}
        repeatCount={leftRepeatCount}
        scale={scale}
        tileHeight={leftTileHeight}
        parallax={parallax}
      />

      <CakeColumn
        pattern={rightPattern}
        align='right'
        parallaxFactor={PARALLAX.right}
        repeatCount={rightRepeatCount}
        scale={scale}
        tileHeight={rightTileHeight}
        parallax={parallax}
      />
    </div>
  );
}

import type { HeroOverlayRect } from './useHomeCakeBackgroundBounds';

type CakeBackgroundProps = {
  className?: string;
  fillHeight?: number;
  parallax?: boolean;
  placement?: 'absolute' | 'fixed';
  topOffset?: number;
  overlayRect?: HeroOverlayRect | null;
};

export function CakeBackground({
  className,
  fillHeight,
  parallax = true,
  placement = 'fixed',
  topOffset,
  overlayRect,
}: CakeBackgroundProps) {
  const viewportWidth = useViewportWidth();
  const isMobile = viewportWidth > 0 && viewportWidth < BREAKPOINTS.tablet;
  const effectiveParallax = parallax && !isMobile;

  const content = (
    <div
      aria-hidden
      className={joinClassNames(placement === 'fixed' ? s.fixed : s.absolute, className)}
    >
      {!isMobile && overlayRect != null && overlayRect.height > 0 && (
        <div
          className={s.heroOverlay}
          style={{
            top: overlayRect.top,
            left: overlayRect.left,
            width: overlayRect.width,
            height: overlayRect.height,
          }}
        />
      )}

      {!isMobile && (
        <CakeBackgroundLayer
          className={s.layer}
          fillHeight={fillHeight}
          parallax={effectiveParallax}
          style={topOffset != null && topOffset > 0
            ? { paddingTop: topOffset }
            : undefined}
        />
      )}
    </div>
  );

  if (placement === 'fixed') {
    return createPortal(content, document.body);
  }

  return content;
}
