import { style } from '@vanilla-extract/css';

export const base = style({
  zIndex: 100,
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
});

export const nav = style({ mixBlendMode: 'difference' });

export const logoLink = style({ display: 'inline-flex' });
