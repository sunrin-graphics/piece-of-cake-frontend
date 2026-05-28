import { interactiveLinkCherryFlat } from '@/styles/interactive.css';
import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, style } from '@vanilla-extract/css';

export const table = style({ width: '100%' });

export const grid = style({
  display: 'grid',
  width: '100%',
  gridTemplateColumns: '120px minmax(0, 1fr)',
  alignItems: 'start',
  padding: '6px 8px',
});

export const gridCenter = style([
  grid,
  { alignItems: 'center' },
]);

export const tableHeader = style({
  backgroundColor: colorVars.grayscale[6],
  border: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const tableRow = style({
  backgroundColor: colorVars.static.white,
  border: `1.5px solid ${colorVars.grayscale[6]}`,
  selectors: { '& + &': { borderTop: 'none' } },
});

globalStyle(`${tableHeader} + ${tableRow}`, { borderTop: 'none' });

export const graduateLink = style([
  interactiveLinkCherryFlat,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '4px 6px',
    textDecoration: 'none',
  },
]);

globalStyle(`${graduateLink} span`, {
  color: 'inherit',
  display: 'inline-block',
  transition: 'transform 0.2s ease',
  transformOrigin: 'left center',
});

globalStyle(`${graduateLink}:hover span`, { transform: 'scale(1.05)' });

globalStyle(`${graduateLink}:active span`, { transform: 'scale(0.95)' });
