import { style } from '@vanilla-extract/css';

export const page = style({ position: 'relative' });

export const heroShell = style({
  position: 'relative',
  overflow: 'hidden',
});

export const content = style({
  position: 'relative',
  zIndex: 1,
});
