import { styleVariants } from '@vanilla-extract/css';
import { fontFamily } from '../fonts.css.ts';
import { typography } from './typography';

type TypographyStyleInput = {
  fontFamily: 'sans' | 'display';
  fontWeight: number;
  fontSize: number;
  lineHeight: string;
  letterSpacing?: string;
};

function resolveTypographyStyle({
  fontFamily: family,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
}: TypographyStyleInput) {
  return {
    fontFamily: family === 'sans' ? fontFamily.sans : fontFamily.display,
    fontWeight,
    fontSize: `${fontSize}px`,
    lineHeight,
    wordBreak: 'keep-all' as const,
    ...letterSpacing ? { letterSpacing } : {},
  };
}

export const bodyTypography = styleVariants({
  default: resolveTypographyStyle(typography.body.default),
  accent: resolveTypographyStyle(typography.body.accent),
  paragraph: resolveTypographyStyle(typography.body.paragraph),
  bigger1: resolveTypographyStyle(typography.body.bigger1),
  bigger2: resolveTypographyStyle(typography.body.bigger2),
});

export const titleTypography = styleVariants({
  bigger: resolveTypographyStyle(typography.title.bigger),
  display: resolveTypographyStyle(typography.title.display),
  primary: resolveTypographyStyle(typography.title.primary),
});
