import { interactiveLinkLight } from '@/styles/interactive.css';

import { style } from '@vanilla-extract/css';

export const link = style([
  interactiveLinkLight,
  {
    display: 'inline-flex',
    padding: '4px 6px',
    borderRadius: 4,
    textDecoration: 'none',
  },
]);

export const opacity = style({ opacity: 0.5 });

export const disabled = style({
  opacity: 0.5,
  cursor: 'not-allowed',
  pointerEvents: 'none',
  selectors: {
    '&:hover': {
      color: 'inherit', transform: 'none',
    },
    '&:active': {
      color: 'inherit', transform: 'none',
    },
  },
});
