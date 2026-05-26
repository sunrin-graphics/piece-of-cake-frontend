import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';
import receiptBackground from '@/assets/images/receipt.png';

const thanksDashColor = '#2F1611';

export const thanksSection = style({
  position: 'relative',
  zIndex: 1,
  width: '100%',
  maxWidth: '100%',
  overflowX: 'clip',
});

export const receiptStage = style({
  width: '100%',
  maxWidth: 340,
  marginInline: 'auto',
});

export const receiptMotion = style({
  width: '100%',
  maxWidth: 340,
  marginInline: 'auto',
  transformOrigin: '50% 12%',
  willChange: 'transform, opacity',
});

export const receipt = style({
  width: '100%',
  maxWidth: 340,
  minWidth: 0,
  boxSizing: 'border-box',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  backgroundImage: `url(${receiptBackground})`,
  backgroundSize: '100% 100%',
  backgroundPosition: 'top center',
  backgroundRepeat: 'no-repeat',
  padding: 20,
});

export const thanksBlock = style({
  width: '100%',
  minWidth: 0,
});

export const namesColumn = style({
  flexShrink: 0,
  minWidth: 0,
});

export const partLabel = style({
  flex: '0 1 auto',
  minWidth: 0,
  maxWidth: '46%',
  whiteSpace: 'nowrap',
});

export const titleLogo = style({
  display: 'block',
  width: '100%',
  maxWidth: '100%',
  height: 'auto',
});

export const partNameHeader = style({
  width: '100%',
  paddingBlock: 4,
  backgroundImage: `
    repeating-linear-gradient(to right, ${thanksDashColor} 0, ${thanksDashColor} 4px, transparent 4px, transparent 8px),
    repeating-linear-gradient(to right, ${thanksDashColor} 0, ${thanksDashColor} 4px, transparent 4px, transparent 8px)
  `,
  backgroundSize: '100% 1.5px',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'top, bottom',
});

export const dashedStroke = style({
  flex: 1,
  minWidth: 8,
  height: 1,
  flexShrink: 1,
  alignSelf: 'center',
  backgroundImage: `repeating-linear-gradient(to right, ${colorVars.grayscale[6]} 0, ${colorVars.grayscale[6]} 4px, transparent 4px, transparent 8px)`,
  backgroundSize: '100% 1px',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
});
