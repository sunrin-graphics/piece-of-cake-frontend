import { interactive, interactiveLinkCherryFlat } from '@/styles/interactive.css';
import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import receiptBackground from '@/assets/images/receipt.png';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';

export const page = style({ position: 'relative' });

export const content = style({
  position: 'relative',
  zIndex: 1,
});

export const receipt = style({
  width: '100%',
  maxWidth: '100%',
  marginInline: 'auto',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  backgroundImage: `url(${receiptBackground})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  padding: 16,
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.tablet}px)`]: {
      padding: 24,
      maxWidth: 520,
    },
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: {
      padding: 32,
      width: 560,
      maxWidth: 560,
    },
  },
});

export const receiptBlock = style({
  width: '100%',
  paddingBlock: 4,
});

export const titleBlock = style({
  width: '100%',
  marginBottom: 24,
});

export const titleLogo = style({
  display: 'block',
  width: '100%',
  height: 'auto',
});

export const divider = style({
  width: '100%',
  height: 1,
  border: 'none',
  backgroundImage: `repeating-linear-gradient(to right, ${colorVars.grayscale[6]} 0, ${colorVars.grayscale[6]} 12px, transparent 12px, transparent 20px)`,
  backgroundSize: '100% 1px',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
});

const tableGrid = {
  display: 'grid',
  gridTemplateColumns: '32px minmax(0, 1fr) minmax(0, 80px)',
  gap: 12,
  width: '100%',
  '@media': {
    [`screen and (min-width: ${BREAKPOINTS.tablet}px)`]: { gridTemplateColumns: '32px minmax(0, 1fr) minmax(0, 96px)' },
    [`screen and (min-width: ${BREAKPOINTS.desktop}px)`]: { gridTemplateColumns: '32px minmax(0, 1fr) minmax(0, 128px)' },
  },
} as const;

export const tableBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  width: '100%',
  paddingBlock: 4,
  position: 'relative',
});

export const tableHeader = style([
  tableGrid,
  { paddingBlock: 4 },
]);

export const tableRow = style([
  tableGrid,
  { alignItems: 'start' },
]);

const wrapCell = style({
  minWidth: 0,
  whiteSpace: 'normal',
  overflowWrap: 'break-word',
  wordBreak: 'break-word',
});

export const contentCell = wrapCell;

export const authorCell = style([
  wrapCell,
  { textAlign: 'left' },
]);

globalStyle(`${contentCell} > *, ${authorCell} > *`, {
  display: 'block',
  whiteSpace: 'normal',
  overflowWrap: 'break-word',
  wordBreak: 'break-word',
});

export const addEntryButton = style([
  interactiveLinkCherryFlat,
  {
    display: 'inline-flex',
    alignItems: 'center',
    padding: 0,
    margin: 0,
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    textAlign: 'left',
  },
]);

globalStyle(`${addEntryButton} span`, {
  color: 'inherit',
  display: 'inline-block',
  transition: 'transform 0.2s ease',
  transformOrigin: 'left center',
});

globalStyle(`${addEntryButton}:hover span`, { transform: 'scale(1.05)' });

globalStyle(`${addEntryButton}:active span`, { transform: 'scale(0.95)' });

export const summaryBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 0,
  width: '100%',
  paddingBlock: 4,
});

export const summaryRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  gap: 16,
});

export const closingReceiptBlock = style({
  width: '100%',
  paddingTop: 24,
  paddingBottom: 4,
});

export const closingBlock = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 4,
  width: '100%',
});

export const closingText = style({ textAlign: 'center' });

export const barcode = style({
  display: 'block',
  width: 'min(100%, 319px)',
  height: 'auto',
  marginInline: 'auto',
});

export const floatingButton = style([
  interactive,
  {
    position: 'fixed',
    bottom: 24,
    right: 24,
    zIndex: 100,
    paddingBlock: 12,
    paddingInline: 24,
    borderRadius: 100,
    backgroundColor: colorVars.brand.cherishCherry,
    outline: `2px solid ${colorVars.brand.brownie}`,
    outlineOffset: 0,
    border: 'none',
    cursor: 'pointer',
  },
]);

const spin = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' },
});

export const statusState = style({
  minHeight: 120,
  paddingBlock: 24,
});

export const spinner = style({ animation: `${spin} 1s linear infinite` });
