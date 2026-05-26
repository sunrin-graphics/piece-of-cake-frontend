import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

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
});
