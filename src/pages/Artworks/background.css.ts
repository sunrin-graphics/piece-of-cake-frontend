import { style } from '@vanilla-extract/css';
import { DESIGN_COLUMN_WIDTH } from './background.config';

export const base = style({
  position: 'fixed',
  inset: 0,
  zIndex: 0,
  overflow: 'visible',
  pointerEvents: 'none',
  backgroundColor: '#2F1611',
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
  width: DESIGN_COLUMN_WIDTH,
  transformOrigin: 'top left',
});

export const columnScaleRight = style({
  width: DESIGN_COLUMN_WIDTH,
  marginLeft: 'auto',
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

export const windowFrame = style({
  position: 'relative',
  width: '100%',
  overflow: 'hidden',
  isolation: 'isolate',
});

export const windowBackground = style({
  position: 'absolute',
  top: 0,
  left: 0,
  zIndex: 0,
  width: '100vw',
  height: '100vh',
  pointerEvents: 'none',
  overflow: 'visible',
});

export const windowOverlay = style({
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  pointerEvents: 'none',
});

export const windowContent = style({
  position: 'relative',
  zIndex: 2,
});
