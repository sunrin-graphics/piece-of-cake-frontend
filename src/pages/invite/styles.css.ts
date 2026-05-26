import { fontFamily } from '@/styles/fonts.css';
import { interactive } from '@/styles/interactive.css';
import { colorVars } from '@/styles/theme/colors.css';

import { style } from '@vanilla-extract/css';

export {
  cakeHeader, frame as infoFrame, frameInner as infoInner, frame as letterFrame, letterFrameContainer, frameInner as letterInner, frame as logoFrame, frameInnerLogo as logoInner,
} from '@/components/invite/styles.css';

export const IdpageContainer = style({
  minHeight: '100dvh',
  paddingTop: 44,
  backgroundColor: colorVars.brand.chocolate,
});

export const pageContainer = style({
  minHeight: '100dvh',
  paddingTop: 44,
  backgroundColor: 'white',
});

export const actionBar = style({
  display: 'flex',
  width: '100%',
  gap: 8,
  borderRadius: 8,
  overflow: 'hidden',
});

export const actionButton = style([
  interactive,
  {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    padding: '16px 0',
    cursor: 'pointer',
    textDecoration: 'none',
    color: colorVars.brand.brownie,
    backgroundColor: '#FFF1C1',
    borderRadius: 0,
  },
]);

export const inputField = style({
  width: '100%',
  padding: 16,
  height: 55,
  border: `1px solid ${colorVars.grayscale[90]}`,
  borderRadius: 12,
  backgroundColor: 'white',
  fontSize: 15,
  fontWeight: 500,
  fontFamily: fontFamily.sans,
  lineHeight: '150%',
  letterSpacing: '-0.05em',
  color: colorVars.brand.brownie,
  outline: 'none',
  '::placeholder': { color: colorVars.grayscale[65] },
});

export const primaryButton = style([
  interactive,
  {
    width: '100%',
    padding: 16,
    backgroundColor: colorVars.brand.cherishCherry,
    color: colorVars.brand.milkWhite,
    border: 'none',
    borderRadius: 12,
    cursor: 'pointer',
    textAlign: 'center',
  },
]);

export const secondaryButton = style([
  interactive,
  {
    width: '100%',
    padding: 16,
    backgroundColor: colorVars.brand.custardCream,
    color: colorVars.brand.chocolate,
    borderRadius: 12,
    cursor: 'pointer',
    textAlign: 'center',
  },
]);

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
