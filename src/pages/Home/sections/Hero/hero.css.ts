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
  height: 'calc(100vh - 60px - 60px)',
  minHeight: 400,
});

export const hero = style({
  position: 'relative',
  width: '100%',
  height: '100%',
  borderRadius: 24,
});

export const heroOverlay = style({
  position: 'absolute',
  inset: 0,
  zIndex: -1,
  backgroundColor: '#00000033',
  borderRadius: 24,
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
  flex: 1,
  width: '100%',
  minHeight: 0,
  objectFit: 'contain',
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
