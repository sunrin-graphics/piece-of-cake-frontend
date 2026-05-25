import { interactiveScale } from '@/styles/interactive.css';

import { style } from '@vanilla-extract/css';

export const base = style({
  zIndex: 100,
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100dvw',
});

export const nav = style({ mixBlendMode: 'difference' });

export const logoLink = style([
  interactiveScale,
  { display: 'inline-flex' },
]);
