import * as s from './background.css';

import {
  type CakePlacement,
  LEFT_COLUMN_PATTERN,
  PARALLAX,
  RIGHT_COLUMN_PATTERN,
  TILE_HEIGHT,
} from './background.config';
import { useDocumentHeight, useParallaxScroll, useViewportHeight } from './useParallaxScroll';

function CakeColumn({
  pattern,
  align,
  parallaxFactor,
  scrollY,
  repeatCount,
}: {
  pattern: CakePlacement[];
  align: 'left' | 'right';
  parallaxFactor: number;
  scrollY: number;
  repeatCount: number;
}) {
  const trackHeight = repeatCount * TILE_HEIGHT;

  return (
    <div className={align === 'left' ? s.columnLeft : s.columnRight}>
      <div
        className={s.columnTrack}
        style={{
          height: trackHeight,
          transform: `translate3d(0, ${-scrollY * parallaxFactor}px, 0)`,
        }}
      >
        {Array.from({ length: repeatCount }, (_, tileIndex) => pattern.map(({
          id,
          Cake,
          width,
          top,
          x,
          rotate,
        }) => (
          <div
            key={`${id}-${tileIndex}`}
            className={s.cakeItem}
            style={{
              top: (tileIndex * TILE_HEIGHT) + top,
              width,
              ...align === 'left'
                ? { left: x }
                : { right: x },
              transform: `rotate(${rotate}deg)`,
            }}
          >
            <Cake
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
              }}
            />
          </div>
        )))}
      </div>
    </div>
  );
}

export function ArtworksBackground() {
  const scrollY = useParallaxScroll();
  const documentHeight = useDocumentHeight();
  const viewportHeight = useViewportHeight();
  const maxFactor = Math.max(PARALLAX.left, PARALLAX.right);
  const maxScroll = Math.max(documentHeight - viewportHeight, 0);
  const requiredTrackHeight = (maxScroll * maxFactor) + viewportHeight;

  const repeatCount = Math.max(4,
    Math.ceil(requiredTrackHeight / TILE_HEIGHT) + 2);

  return (
    <div
      aria-hidden
      className={s.base}
    >
      <CakeColumn
        pattern={LEFT_COLUMN_PATTERN}
        align='left'
        parallaxFactor={PARALLAX.left}
        scrollY={scrollY}
        repeatCount={repeatCount}
      />

      <CakeColumn
        pattern={RIGHT_COLUMN_PATTERN}
        align='right'
        parallaxFactor={PARALLAX.right}
        scrollY={scrollY}
        repeatCount={repeatCount}
      />
    </div>
  );
}
