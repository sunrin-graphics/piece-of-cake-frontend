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
