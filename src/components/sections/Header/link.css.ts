import { interactive } from '@/styles/interactive.css';

import { style } from '@vanilla-extract/css';

export const link = style([
  interactive,
  {
    display: 'inline-flex',
    padding: '4px 6px',
    borderRadius: 4,
  },
]);

export const opacity = style({ opacity: 0.5 });
