import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, style } from '@vanilla-extract/css';

const hoverOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 10%, transparent)`;
const activeOverlay = `color-mix(in srgb, ${colorVars.brand.brownie} 20%, transparent)`;

export const scaleTransition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';

export const interactiveScaleSelectors = {
  '&:hover': { transform: 'scale(1.03)' },
  '&:active': { transform: 'scale(0.97)' },
};

export const interactiveScale = style({
  transition: scaleTransition,
  selectors: interactiveScaleSelectors,
});

function linkColorStates(baseColor: string, scale = false) {
  return {
    color: baseColor,
    transition: scale ? `color 0.3s cubic-bezier(0.16, 1, 0.3, 1), ${scaleTransition}` : 'color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    ...scale ? { transform: 'scale(1)' } : {},
    selectors: {
      '&:hover': {
        color: `color-mix(in srgb, ${colorVars.brand.brownie} 10%, ${baseColor})`,
        ...scale ? { transform: 'scale(1.03)' } : {},
      },
      '&:active': {
        color: `color-mix(in srgb, ${colorVars.brand.brownie} 20%, ${baseColor})`,
        ...scale ? { transform: 'scale(0.97)' } : {},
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
      transition: 'background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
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
