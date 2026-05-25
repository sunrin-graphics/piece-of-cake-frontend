import { style } from '@vanilla-extract/css';

export const base = style({
  position: 'fixed',
  inset: 0,
  zIndex: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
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

export const columnTrack = style({
  position: 'relative',
  width: '100%',
  willChange: 'transform',
});

export const cakeItem = style({
  position: 'absolute',
  display: 'block',
});
