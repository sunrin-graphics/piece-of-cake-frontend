import { interactiveLinkCherryFlat, scaleTransition } from '@/styles/interactive.css';
import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';

export const page = style({ position: 'relative' });

export const content = style({ position: 'relative', zIndex: 1 });

const spin = keyframes({
  from: { transform: 'rotate(0deg)' },
  to: { transform: 'rotate(360deg)' },
});

export const spinner = style({ animation: `${spin} 1s linear infinite` });

export const statusState = style({ minHeight: 200 });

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
  backgroundColor: colorVars.static.white,
  border: `1.5px solid ${colorVars.grayscale[6]}`,
  overflow: 'hidden',
});

/* ── 사진 ── */
export const photoCell = style({
  flexShrink: 0,
  width: 120,
  alignSelf: 'stretch',
  backgroundColor: colorVars.grayscale[90],
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const photo = style({
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

/* ── 정보 ── */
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
  display: 'flex',
  alignItems: 'stretch',
  selectors: { '& + &': { borderTop: `1.5px solid ${colorVars.grayscale[6]}` } },
});

export const infoLabel = style({
  flexShrink: 0,
  width: 80,
  display: 'flex',
  alignItems: 'center',
  padding: '6px 8px',
  borderRight: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const infoValueCell = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
});

export const infoValueText = style({
  padding: '6px 8px',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

/* ── 링크 ── */
export const infoValueLink = style([
  interactiveLinkCherryFlat,
  {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    minWidth: 0,
    padding: '6px 8px',
    textDecoration: 'none',
  },
]);

export const infoValueLinkInner = style({
  transform: 'scale(1)',
  transformOrigin: 'left center',
  transition: scaleTransition,
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  minWidth: 0,
  selectors: {
    [`${infoValueLink}:hover &`]: { transform: 'scale(1.05)' },
    [`${infoValueLink}:active &`]: { transform: 'scale(0.95)' },
  },
});

globalStyle(`${infoValueLinkInner} svg`, { flexShrink: 0 });

export const infoValueLinkText = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  minWidth: 0,
});
