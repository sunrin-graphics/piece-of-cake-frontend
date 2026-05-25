import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, style } from '@vanilla-extract/css';

const hoverOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 10%, transparent)`;
const activeOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 20%, transparent)`;

function linkColorStates(baseColor: string) {
  return {
    color: baseColor,
    transition: 'color 0.2s ease',
    selectors: {
      '&:hover': {
        color: `color-mix(in srgb, ${colorVars.brand.brownie} 10%, ${baseColor})`,
      },
      '&:active': {
        color: `color-mix(in srgb, ${colorVars.brand.brownie} 20%, ${baseColor})`,
      },
    },
  };
}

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

export const interactiveLinkCherry = style(linkColorStates(colorVars.brand.cherishCherry));

export const interactiveLinkLight = style(linkColorStates(colorVars.grayscale[100]));

export const interactiveLinkDark = style(linkColorStates(colorVars.grayscale[6]));

globalStyle(`${interactiveLinkCherry}, ${interactiveLinkLight}, ${interactiveLinkDark} svg`, {
  stroke: 'currentColor',
  transition: 'stroke 0.2s ease',
});
