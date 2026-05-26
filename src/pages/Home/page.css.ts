import { style } from '@vanilla-extract/css';

export const page = style({
  position: 'relative',
  minHeight: '100dvh',
});

export const content = style({
  position: 'relative',
  zIndex: 1,
});
