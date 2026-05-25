import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';
export const base = style({
  zIndex: 100,
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  transition: 'background-color 0.25s ease, backdrop-filter 0.25s ease',
});

export const scrolled = style({
  backgroundColor: `color-mix(in srgb, ${colorVars.brand.brownie} 75%, transparent)`,
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
});
