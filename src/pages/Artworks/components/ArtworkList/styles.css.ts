import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, style } from '@vanilla-extract/css';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';

export const list = style({ width: '100%' });

export const rowGrid = style({
  display: 'grid',
  width: '100%',
  gridTemplateColumns: 'minmax(0, 1fr) 40%',
  gap: 24,
  alignItems: 'center',
  padding: '6px 8px',
  '@media': { [`screen and (min-width: ${BREAKPOINTS.tablet}px)`]: { gridTemplateColumns: 'minmax(0, 1fr) 25% 25%' } },
});

export const header = style({
  backgroundColor: colorVars.grayscale[6],
  border: `1.5px solid ${colorVars.grayscale[6]}`,
});

export const headerGrid = style([
  rowGrid,
  {
    alignItems: 'center',
    padding: '8px',
  },
]);

export const row = style({
  backgroundColor: colorVars.static.white,
  border: `1.5px solid ${colorVars.grayscale[6]}`,
  borderTop: 'none',
  transition: 'background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  cursor: 'pointer',
  selectors: {
    '& + &': { borderTop: 'none' },
    '&:hover': { backgroundColor: colorVars.brand.cherishCherry, color: colorVars.static.white },
  },
});

globalStyle(`${row} span`, {
  transition: 'color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
});

globalStyle(`${row}:hover span`, {
  color: colorVars.static.white,
});

globalStyle(`${row}:hover span:first-child`, {
  color: colorVars.grayscale[100],
});

globalStyle(`${header} + ${row}`, { borderTop: 'none' });

export const ingredientsCell = style({ '@media': { [`screen and (max-width: ${BREAKPOINTS.tablet - 1}px)`]: { display: 'none' } } });

export const designersCell = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  minWidth: 0,
});

export const previewWrap = style({
  padding: '4px 8px 6px',
  backgroundColor: colorVars.brand.cherishCherry,
});

export const documentPreview = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  width: 320,
  height: 200,
  backgroundColor: colorVars.grayscale[90],
  outline: `1.5px solid ${colorVars.grayscale[6]}`,
  outlineOffset: '-1.5px',
});

export const previewImage = style({
  display: 'block',
  width: 320,
  height: 200,
  objectFit: 'cover',
  backgroundColor: colorVars.brand.cottonPink,
  outline: `1.5px solid ${colorVars.grayscale[6]}`,
  outlineOffset: '-1.5px',
});
