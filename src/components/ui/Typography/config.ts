import { bodyTypography, titleTypography } from '@/styles/theme';

export const typographyConfig = {
  'body.default': {
    tag: 'span',
    className: bodyTypography.default,
  },
  'body.accent': {
    tag: 'strong',
    className: bodyTypography.accent,
  },
  'body.paragraph': {
    tag: 'p',
    className: bodyTypography.paragraph,
  },
  'body.bigger1': {
    tag: 'span',
    className: bodyTypography.bigger1,
  },
  'body.bigger2': {
    tag: 'span',
    className: bodyTypography.bigger2,
  },
  'title.bigger': {
    tag: 'h1',
    className: titleTypography.bigger,
  },
  'title.display': {
    tag: 'h2',
    className: titleTypography.display,
  },
  'title.primary': {
    tag: 'h3',
    className: titleTypography.primary,
  },
} as const;

export type TypographyVariant = keyof typeof typographyConfig;
