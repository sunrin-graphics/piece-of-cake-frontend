import { style } from '@vanilla-extract/css';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';

const mapFrame = {
  width: '100%',
  aspectRatio: '16 / 9',
  borderRadius: 16,
  overflow: 'hidden',
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.tablet}px)`]: { width: 480 },
  },
} as const;

export const mapContainer = style(mapFrame);

export const map = style({
  width: '100%',
  height: '100%',
});

export const mapFallback = style([
  mapFrame,
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    textAlign: 'center',
  },
]);
