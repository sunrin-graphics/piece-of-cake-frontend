import { createVar, globalStyle, keyframes, style } from '@vanilla-extract/css';

const logoDark = createVar();
const logoPink = createVar();

const logoBounceIn = keyframes({
  '0%': {
    opacity: 0,
    transform: 'scale(0.8)',
  },
  '100%': {
    opacity: 1,
    transform: 'scale(1)',
  },
});

export const heroWrapper = style({
  width: '100%',
  padding: 16,
  height: 'calc(100vh - 60px)',
  minHeight: 400,
});

export const hero = style({
  position: 'relative',
  width: '100%',
  height: '100%',
  borderRadius: 24,
  '@media': {
    '(max-width: 767px)': {
      backgroundColor: '#00000033',
    },
  },
});

export const heroCake = style({ zIndex: 0 });

export const heroContent = style({
  position: 'relative',
  zIndex: 1,
  width: '100%',
  minHeight: 'inherit',
});

export const mainLogo = style({
  display: 'block',
  flex: 1,
  width: '100%',
  height: '100%',
  minHeight: 0,
  objectFit: 'contain',
  vars: {
    [logoDark]: '#50372A',
    [logoPink]: '#FEC8FC',
    '--logo-dark': '#50372A',
    '--logo-pink': '#FEC8FC',
  },
  animation: `${logoBounceIn} 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both`,
});

export const logoWrapper = style({
  position: 'relative',
  flex: 1,
  width: 'fit-content',
  maxWidth: '100%',
  minHeight: 0,
  display: 'flex',
  alignSelf: 'center',
  cursor: 'pointer',
});

export const photoOverlay = style({
  position: 'absolute',
  inset: 0,
  opacity: 0,
  transition: 'opacity 0.4s ease',
  pointerEvents: 'none',
  animation: 'none',
  selectors: {
    [`${logoWrapper}:hover &`]: {
      opacity: 1,
    },
  },
});

globalStyle(`${photoOverlay} .outer-shape path`, {
  fill: 'url(#photo-fill)',
});

globalStyle(`${photoOverlay} .inner-shape`, {
  display: 'none',
});

globalStyle(`${photoOverlay} g[filter]`, {
  filter: 'none',
});
