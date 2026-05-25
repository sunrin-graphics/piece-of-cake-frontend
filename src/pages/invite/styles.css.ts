import { fontFamily } from '@/styles/fonts.css';
import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

export {
  cakeHeader,
  frame as logoFrame,
  frame as letterFrame,
  frame as infoFrame,
  frameInnerLogo as logoInner,
  frameInner as letterInner,
  frameInner as infoInner,
  letterFrameContainer,
} from '@/components/invite/styles.css';

export const pageContainer = style({
  minHeight: '100dvh',
  paddingTop: 44,
  backgroundColor: colorVars.brand.webBack,
});

export const actionBar = style({
  display: 'flex',
  width: '100%',
  gap: 8,
  borderRadius: 8,
  overflow: 'hidden',
});

export const actionButton = style({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  padding: '16px 0',
  cursor: 'pointer',
  textDecoration: 'none',
  color: colorVars.brand.brownie,
  backgroundColor: '#EED583',
  ':hover': { opacity: 0.7 },
});

export const inputField = style({
  width: '100%',
  padding: 16,
  height: 55,
  border: `1px solid ${colorVars.grayscale[90]}`,
  borderRadius: 12,
  backgroundColor: colorVars.brand.backWeb,
  fontSize: 15,
  fontWeight: 500,
  fontFamily: fontFamily.sans,
  lineHeight: '150%',
  letterSpacing: '-0.05em',
  color: colorVars.brand.brownie,
  outline: 'none',
  '::placeholder': { color: colorVars.grayscale[65] },
});

export const primaryButton = style({
  width: '100%',
  padding: 16,
  backgroundColor: colorVars.brand.cherishCherry,
  color: colorVars.brand.milkWhite,
  border: 'none',
  borderRadius: 12,
  cursor: 'pointer',
  textAlign: 'center',
  ':hover': { opacity: 0.9 },
});

export const secondaryButton = style({
  width: '100%',
  padding: 16,
  backgroundColor: colorVars.brand.backWeb,
  color: colorVars.brand.brownie,
  borderRadius: 12,
  cursor: 'pointer',
  textAlign: 'center',
  ':hover': { opacity: 0.7 },
});

export const previewImage = style({
  width: '66%',
  aspectRatio: '261 / 386',
  objectFit: 'cover',
  alignSelf: 'center',
});

export const buttonRow = style({
  display: 'flex',
  gap: 8,
  width: '100%',
});
