import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

export const container = style({
  width: '100%',
  textAlign: 'center',
  color: colorVars.grayscale[100],
});
