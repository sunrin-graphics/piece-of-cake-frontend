import { colorVars } from '@/styles/theme/colors.css';

import { createVar, keyframes, style } from '@vanilla-extract/css';

const logoDark = createVar();
const logoPink = createVar();

const logoBounceIn = keyframes({
  '0%': {
    opacity: 0,
    transform: 'scale(0)',
  },
  '100%': {
    opacity: 1,
    transform: 'scale(1)',
  },
});

export const heroWrapper = style({
  width: '100%',
  padding: 16,
});

export const hero = style({
  position: 'relative',
  width: '100%',
  minHeight: 640,
  borderRadius: 24,
  overflow: 'hidden',
  // backgroundColor: `color-mix(in srgb, ${colorVars.brand.brownie} 20%, transparent)`,
  // backdropFilter: 'blur(20px)',
});

export const heroOverlay = style({
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  // backgroundColor: '#00000033',
  pointerEvents: 'none',
});

export const heroCake = style({ zIndex: 0 });

export const heroContent = style({
  position: 'relative',
  zIndex: 2,
  width: '100%',
  minHeight: 'inherit',
});

export const mainLogo = style({
  display: 'block',
  width: 'min(100%, 543px)',
  height: 'auto',
  vars: {
    [logoDark]: '#50372A',
    [logoPink]: '#FEC8FC',
    '--logo-dark': '#50372A',
    '--logo-pink': '#FEC8FC',
  },
  transition: '--logo-dark 0.24s ease, --logo-pink 0.24s ease',
  animation: `${logoBounceIn} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both`,
  ':hover': {
    vars: {
      [logoDark]: '#2F1611',
      [logoPink]: '#2F1611',
      '--logo-dark': '#2F1611',
      '--logo-pink': '#2F1611',
    },
  },
});
