import { interactiveLinkCherryFlat } from '@/styles/interactive.css';

import { globalStyle, style } from '@vanilla-extract/css';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';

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
