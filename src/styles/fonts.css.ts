import { fontFace } from '@vanilla-extract/css';
import wildGag from '@/assets/fonts/[KIM]WILDgag.ttf';
import suitMedium from '@/assets/fonts/SUIT-Medium.woff2';
import suitRegular from '@/assets/fonts/SUIT-Regular.woff2';
import suitSemiBold from '@/assets/fonts/SUIT-SemiBold.woff2';

export const suitFont = fontFace([
  {
    src: `url(${suitRegular}) format('woff2')`,
    fontWeight: '400',
    fontStyle: 'normal',
    fontDisplay: 'swap',
  },
  {
    src: `url(${suitMedium}) format('woff2')`,
    fontWeight: '500',
    fontStyle: 'normal',
    fontDisplay: 'swap',
  },
  {
    src: `url(${suitSemiBold}) format('woff2')`,
    fontWeight: '600',
    fontStyle: 'normal',
    fontDisplay: 'swap',
  },
]);

export const wildGagFont = fontFace({
  src: `url(${wildGag}) format('truetype')`,
  fontWeight: '400',
  fontStyle: 'normal',
  fontDisplay: 'swap',
});

export const fontFamily = {
  sans: suitFont,
  display: wildGagFont,
} as const;
