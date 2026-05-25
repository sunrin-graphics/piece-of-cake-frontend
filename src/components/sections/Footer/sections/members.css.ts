import { interactiveLinkDark } from '@/styles/interactive.css';

import { style } from '@vanilla-extract/css';

export const footerLink = style([
  interactiveLinkDark,
  {
    display: 'inline-flex',
    padding: '4px 6px',
    borderRadius: 4,
    textDecoration: 'none',
  },
]);
