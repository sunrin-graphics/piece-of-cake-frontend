export const typography = {
  body: {
    default: {
      fontFamily: 'sans',
      fontWeight: 500,
      fontSize: 15,
      lineHeight: '150%',
      letterSpacing: '-0.05em',
    },
    accent: {
      fontFamily: 'sans',
      fontWeight: 600,
      fontSize: 17,
      lineHeight: '140%',
      letterSpacing: '-0.05em',
    },
    paragraph: {
      fontFamily: 'sans',
      fontWeight: 500,
      fontSize: 15,
      lineHeight: '170%',
      letterSpacing: '-0.05em',
    },
    bigger1: {
      fontFamily: 'sans',
      fontWeight: 500,
      fontSize: 24,
      lineHeight: '170%',
      letterSpacing: '-0.05em',
    },
    bigger2: {
      fontFamily: 'sans',
      fontWeight: 500,
      fontSize: 20,
      lineHeight: '170%',
      letterSpacing: '-0.05em',
    },
  },
  title: {
    bigger: {
      fontFamily: 'sans',
      fontWeight: 600,
      fontSize: 32,
      lineHeight: 'normal',
    },
    display: {
      fontFamily: 'display',
      fontWeight: 400,
      fontSize: 20,
      lineHeight: '89%',
      letterSpacing: '-0.08em',
    },
    primary: {
      fontFamily: 'sans',
      fontWeight: 600,
      fontSize: 20,
      lineHeight: 'normal',
      letterSpacing: '-0.05em',
    },
  },
} as const;

export type TypographyCategory = keyof typeof typography;
export type BodyTypographyVariant = keyof typeof typography.body;
export type TitleTypographyVariant = keyof typeof typography.title;

export type TypographyToken =
  | (typeof typography.body)[BodyTypographyVariant] |
  (typeof typography.title)[TitleTypographyVariant];
