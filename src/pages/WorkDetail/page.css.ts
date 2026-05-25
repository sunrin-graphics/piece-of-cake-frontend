import { interactiveScale } from '@/styles/interactive.css';
import { colorVars } from '@/styles/theme/colors.css';

import { keyframes, style } from '@vanilla-extract/css';

const spin = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' },
});

export const spinner = style({ animation: `${spin} 1s linear infinite` });

export const header = style([
  interactiveScale,
  {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    height: 60,
    display: 'flex',
    alignItems: 'center',
    paddingLeft: 24,
    paddingRight: 24,
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    width: '100%',
    textAlign: 'left',
    transformOrigin: 'left center',
  },
]);

export const titleStroke = style({
  WebkitTextStroke: `4px ${colorVars.brand.cherishCherry}`,
  paintOrder: 'stroke fill',
});

export const arrowWrap = style({
  filter: `drop-shadow(0 0 0 ${colorVars.brand.cherishCherry})`,
  flexShrink: 0,
});
