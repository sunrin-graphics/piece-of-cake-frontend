import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, keyframes, style } from '@vanilla-extract/css';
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
  gap: 0,
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
  },
});

export const card = style({
  display: 'flex',
  flexDirection: 'row',
  border: `1.5px solid ${colorVars.grayscale[6]}`,
  selectors: {
    '& + &': { borderTop: 'none' },
  },
});

globalStyle(`.${card} + .${card}`, {
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: {
      borderTop: `1.5px solid ${colorVars.grayscale[6]}`,
    },
  },
});

globalStyle(`.${card}:nth-child(n+4)`, {
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: {
      borderTop: 'none',
    },
  },
});

globalStyle(`.${card}:nth-child(3n+2)`, {
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: {
      borderLeft: 'none',
      borderRight: 'none',
    },
  },
});

globalStyle(`.${card}:nth-child(3n)`, {
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: {
      borderLeft: 'none',
    },
  },
});

export const photo = style({
  flexShrink: 0,
  width: 100,
  aspectRatio: '1 / 1',
  objectFit: 'cover',
  display: 'block',
  backgroundColor: colorVars.grayscale[90],
});

export const photoPlaceholder = style({
  flexShrink: 0,
  width: 100,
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
  gap: 6,
  padding: '12px 14px',
  borderLeft: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const nameBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
});

export const infoRow = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  gap: '2px 8px',
  alignItems: 'start',
});

export const infoLink = style({
  display: 'contents',
  textDecoration: 'none',
  color: 'inherit',
});

export const infoLabel = style({
  whiteSpace: 'nowrap',
  color: colorVars.grayscale[38],
});

export const infoValue = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  color: colorVars.grayscale[6],
});

export const infoValueLink = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  color: colorVars.brand.cherishCherry,
  textDecoration: 'none',
  ':hover': { textDecoration: 'underline' },
});

export const separator = style({
  width: '100%',
  height: 1,
  backgroundColor: colorVars.grayscale[90],
  margin: '4px 0',
});
