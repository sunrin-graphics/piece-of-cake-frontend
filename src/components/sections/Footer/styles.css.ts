import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

export const base = style({ border: `1.5px solid ${colorVars.grayscale[6]}` });

export const label = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  flexShrink: 0,
});
