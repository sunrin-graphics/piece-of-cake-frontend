import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

export const list = style({
  width: '100%',
  backgroundColor: colorVars.static.white,
});

export const rowGrid = style({
  display: 'grid',
  gridTemplateColumns: '1fr minmax(280px, auto) minmax(160px, auto)',
  gap: 24,
  alignItems: 'center',
  padding: '14px 32px',
});

export const header = style([
  rowGrid,
  { backgroundColor: colorVars.static.black },
]);

export const row = style({
  borderBottom: `1px solid ${colorVars.grayscale[90]}`,
  cursor: 'pointer',
});

export const rowExpanded = style({ backgroundColor: colorVars.brand.cherishCherry });

export const ingredientsCell = style({ textAlign: 'right' });

export const designersCell = style({ textAlign: 'right' });

export const previewWrap = style({
  padding: '0 32px 32px',
  overflow: 'hidden',
});

export const previewImage = style({
  display: 'block',
  width: 280,
  height: 320,
  objectFit: 'cover',
  backgroundColor: colorVars.brand.cottonPink,
});
