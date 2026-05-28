import { colorVars } from '@/styles/theme/colors.css';

import { keyframes, style } from '@vanilla-extract/css';
import { DESIGN_COLUMN_WIDTH } from './config';

const dropIn = keyframes({
  '0%': {
    transform: 'translateY(-60px) scale(0.8)',
    opacity: 0,
  },
  '60%': { transform: 'translateY(8px) scale(1.02)' },
  '100%': { transform: 'translateY(0) scale(1)' },
});

export const cakeItemAnimated = style({ animation: `${dropIn} 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both` });

export const fixed = style({
  position: 'fixed',
  inset: 0,
  zIndex: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
  backgroundColor: colorVars.brand.brownie,
  backgroundImage: 'url(/background.png)',
  backgroundSize: 'cover',
  backgroundRepeat: 'repeat',
});

export const absolute = style({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
});

export const layer = style({
  width: '100%',
  height: '100%',
});

export const column = style({
  position: 'absolute',
  top: 0,
  width: '50%',
  height: '100%',
});

export const columnLeft = style([
  column,
  { left: 0 },
]);

export const columnRight = style([
  column,
  { right: 0 },
]);

export const columnScaleLeft = style({
  position: 'absolute',
  top: 0,
  left: 0,
  width: DESIGN_COLUMN_WIDTH,
  transformOrigin: 'top left',
});

export const columnScaleRight = style({
  position: 'absolute',
  top: 0,
  right: 0,
  width: DESIGN_COLUMN_WIDTH,
  transformOrigin: 'top right',
});

export const columnTrack = style({
  position: 'relative',
  width: '100%',
  willChange: 'transform',
});

export const tile = style({
  position: 'relative',
  width: '100%',
});

export const cakeItem = style({
  position: 'absolute',
  display: 'block',
});

export const heroOverlay = style({
  position: 'absolute',
  borderRadius: 24,
  backgroundColor: '#00000033',
  pointerEvents: 'none',
  zIndex: -1,
});
