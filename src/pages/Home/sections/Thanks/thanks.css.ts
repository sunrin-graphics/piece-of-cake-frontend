import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';
import receiptBackground from '@/assets/images/receipt.png';

const thanksDashColor = '#2F1611';

export const receiptStage = style({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  perspective: 900,
  overflow: 'visible',
});

export const receipt = style({
  width: 340,
  maxWidth: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  backgroundImage: `url(${receiptBackground})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  padding: 20,
  transformOrigin: '50% 12%',
  willChange: 'transform, opacity',
});

export const namesColumn = style({ flexShrink: 0 });

export const partLabel = style({
  flexShrink: 0,
  whiteSpace: 'nowrap',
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
