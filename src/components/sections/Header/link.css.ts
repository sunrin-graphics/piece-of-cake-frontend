import { interactiveLinkLight } from '@/styles/interactive.css';
import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

export const link = style([
  interactiveLinkLight,
  {
    display: 'inline-flex',
    padding: '4px 6px',
    borderRadius: 4,
    textDecoration: 'none',
    transition: 'color 0.2s ease, transform 0.2s ease, opacity 0.2s ease',
  },
]);

export const opacity = style({ opacity: 0.5 });

export const disabled = style({
  color: colorVars.grayscale[65],
  opacity: 0.5,
  cursor: 'not-allowed',
  pointerEvents: 'none',
  selectors: {
    '&:hover': {
      color: colorVars.grayscale[65],
      transform: 'none',
    },
    '&:active': {
      color: colorVars.grayscale[65],
      transform: 'none',
    },
  },
});
