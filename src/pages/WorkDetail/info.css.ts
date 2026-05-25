import { interactiveLinkCherry } from '@/styles/interactive.css';
import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, style } from '@vanilla-extract/css';

export const table = style({ width: '100%' });

export const grid = style({
  display: 'grid',
  width: '100%',
  gridTemplateColumns: '120px 1fr',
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
  interactiveLinkCherry,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '4px 6px',
    borderRadius: 4,
    textDecoration: 'none',
  },
]);
