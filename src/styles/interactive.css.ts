import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

const hoverOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 10%, transparent)`;
const activeOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 20%, transparent)`;

export const interactive = style({
  position: 'relative',
  '::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    pointerEvents: 'none',
    backgroundColor: 'transparent',
    transition: 'background-color 0.2s ease',
  },
  selectors: {
    '&:hover::before': { backgroundColor: hoverOverlay },
    '&:active::before': { backgroundColor: activeOverlay },
  },
});
