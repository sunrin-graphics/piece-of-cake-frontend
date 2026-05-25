import { style } from '@vanilla-extract/css';

export const hero = style({
  position: 'relative',
  width: '100%',
  minHeight: 640,
  borderRadius: 24,
  overflow: 'hidden',
});

export const heroOverlay = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: '#00000055',
  pointerEvents: 'none',
});

export const heroContent = style({
  position: 'relative',
  zIndex: 1,
  width: '100%',
  minHeight: 'inherit',
});

export const mainLogo = style({
  display: 'block',
  width: 'min(100%, 543px)',
  height: 'auto',
});
