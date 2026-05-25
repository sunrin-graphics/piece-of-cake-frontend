import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, style } from '@vanilla-extract/css';

const hoverOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 10%, transparent)`;
const activeOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 20%, transparent)`;

export const scaleTransition = 'transform 0.2s ease';

export const interactiveScaleSelectors = {
  '&:hover': { transform: 'scale(1.05)' },
  '&:active': { transform: 'scale(0.95)' },
};

export const interactiveScale = style({
  transition: scaleTransition,
  selectors: interactiveScaleSelectors,
});

function linkColorStates(baseColor: string, scale = false) {
  return {
    color: baseColor,
    transition: scale ? `color 0.2s ease, ${scaleTransition}` : 'color 0.2s ease',
    ...scale ? { transform: 'scale(1)' } : {},
    selectors: {
      '&:hover': {
        color: `color-mix(in srgb, ${colorVars.brand.brownie} 10%, ${baseColor})`,
        ...scale ? { transform: 'scale(1.05)' } : {},
      },
      '&:active': {
        color: `color-mix(in srgb, ${colorVars.brand.brownie} 20%, ${baseColor})`,
        ...scale ? { transform: 'scale(0.95)' } : {},
      },
    },
  };
}

export const interactive = style([
  interactiveScale,
  {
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
  },
]);

export const interactiveLinkCherry = style(linkColorStates(colorVars.brand.cherishCherry, true));

export const interactiveLinkCherryFlat = style(linkColorStates(colorVars.brand.cherishCherry));

export const interactiveLinkLight = style(linkColorStates(colorVars.grayscale[100], true));

export const interactiveLinkDark = style(linkColorStates(colorVars.grayscale[6]));

globalStyle(`${interactiveLinkCherry}, ${interactiveLinkCherryFlat}, ${interactiveLinkLight}, ${interactiveLinkDark} svg`, {
  stroke: 'currentColor',
  transition: 'stroke 0.2s ease',
});
