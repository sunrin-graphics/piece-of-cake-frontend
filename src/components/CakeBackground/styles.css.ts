import { style } from '@vanilla-extract/css';
import { DESIGN_COLUMN_WIDTH } from './config';

export const fixed = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
  backgroundColor: '#2F1611',
});

export const contained = style({
  position: 'absolute',
  inset: 0,
  zIndex: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
  backgroundColor: '#2F1611',
});

export const layerWrap = style({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  overflow: 'hidden',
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

export const heroFrame = style({
  position: 'relative',
  width: '100%',
  overflow: 'hidden',
  isolation: 'isolate',
  contain: 'paint',
});

export const heroTint = style({
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  pointerEvents: 'none',
});

export const heroContent = style({
  position: 'relative',
  zIndex: 2,
  width: '100%',
  minHeight: 'inherit',
});
