import { colorVars } from '@/styles/theme/colors.css';
import { interactiveLinkCherry } from '@/styles/interactive.css';

import { keyframes, style } from '@vanilla-extract/css';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';

export const page = style({ position: 'relative' });

export const content = style({
  position: 'relative',
  zIndex: 1,
});

const spin = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' },
});

export const spinner = style({ animation: `${spin} 1s linear infinite` });

export const statusState = style({ minHeight: '200px' });

export const grid = style({
  display: 'grid',
  width: '100%',
  gridTemplateColumns: '1fr',
  gap: 12,
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
  },
});

export const card = style({
  display: 'flex',
  flexDirection: 'row',
  backgroundColor: colorVars.static.white,
  border: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const photo = style({
  flexShrink: 0,
  width: '25%',
  aspectRatio: '1 / 1',
  objectFit: 'cover',
  display: 'block',
  backgroundColor: colorVars.grayscale[90],
});

export const photoPlaceholder = style({
  flexShrink: 0,
  width: '25%',
  aspectRatio: '1 / 1',
  backgroundColor: colorVars.grayscale[90],
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const info = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  borderLeft: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const nameBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  padding: 12,
  borderBottom: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const infoRow = style({
  display: 'grid',
  gridTemplateColumns: '80px 1fr',
  alignItems: 'start',
  selectors: {
    '& + &': { borderTop: `1.5px solid ${colorVars.grayscale[6]}` },
  },
});

export const infoLabel = style({
  whiteSpace: 'nowrap',
  color: colorVars.grayscale[6],
  padding: '6px 6px',
  borderRight: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const infoValue = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  color: colorVars.grayscale[6],
  padding: '6px 6px',
});

export const infoValueLink = style([
  interactiveLinkCherry,
  {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    overflow: 'hidden',
    padding: '6px 6px',
    borderRadius: 4,
    textDecoration: 'none',
  },
]);

