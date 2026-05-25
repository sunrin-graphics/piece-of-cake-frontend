import * as s from './background.css';

import { createPortal } from 'react-dom';
import {
  type CakePlacement,
  LEFT_COLUMN_PATTERN,
  PARALLAX,
  resolveCakeInnerTransform,
  resolveColumnScale,
  resolvePatternTileHeight,
  resolvePercent,
  resolvePlacementTop,
  resolveVisualTileHeight,
  RIGHT_COLUMN_PATTERN,
} from './background.config';
import {
  useDocumentHeight,
  useParallaxScroll,
  useViewportHeight,
  useViewportWidth,
} from './useParallaxScroll';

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

export function ArtworksBackground() {
  const scrollY = useParallaxScroll();
  const documentHeight = useDocumentHeight();
  const viewportHeight = useViewportHeight();
  const viewportWidth = useViewportWidth();
  const scale = resolveColumnScale(viewportWidth);
  const leftTileHeight = resolvePatternTileHeight(LEFT_COLUMN_PATTERN, 'left');
  const rightTileHeight = resolvePatternTileHeight(RIGHT_COLUMN_PATTERN, 'right');
  const leftVisualTileHeight = resolveVisualTileHeight(viewportWidth, LEFT_COLUMN_PATTERN, 'left');
  const rightVisualTileHeight = resolveVisualTileHeight(viewportWidth, RIGHT_COLUMN_PATTERN, 'right');
  const maxFactor = Math.max(PARALLAX.left, PARALLAX.right);
  const maxScroll = Math.max(documentHeight - viewportHeight, 0);
  const requiredTrackHeight = (maxScroll * maxFactor) + viewportHeight;

  const leftRepeatCount = Math.max(4,
    Math.ceil(requiredTrackHeight / leftVisualTileHeight) + 2);

  const rightRepeatCount = Math.max(4,
    Math.ceil(requiredTrackHeight / rightVisualTileHeight) + 2);

  return createPortal((
    <div
      aria-hidden
      className={s.base}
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
  ),
  document.body);
}
