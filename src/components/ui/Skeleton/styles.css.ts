import { colorVars } from '@/styles/theme/colors.css';

import { keyframes, style } from '@vanilla-extract/css';

const shimmer = keyframes({
  '0%': { backgroundPosition: '-200% 0' },
  '100%': { backgroundPosition: '200% 0' },
});

export const skeleton = style({
  backgroundColor: colorVars.grayscale[90],
  backgroundImage: `linear-gradient(
    90deg,
    ${colorVars.grayscale[90]} 25%,
    ${colorVars.grayscale[65]} 50%,
    ${colorVars.grayscale[90]} 75%
  )`,
  backgroundSize: '200% 100%',
  animation: `${shimmer} 1.5s infinite linear`,
});
