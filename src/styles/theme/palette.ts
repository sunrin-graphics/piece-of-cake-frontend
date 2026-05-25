export const palette = {
  grayscale: {
    6: '#101010',
    19: '#303030',
    38: '#606060',
    50: '#808080',
    65: '#A6A6A6',
    90: '#E5E5E5',
    100: '#FFFFFF',
  },
  brand: {
    milkWhite: '#FBF9F3',
    brownie: '#2F1611',
    chocolate: '#50372A',
    cherishCherry: '#D95153',
    cottonPink: '#FEC8FC',
    backWeb: '#FAF9F7',
    custardCream: '#ECECB6',
    webBack: '#FFE89C',
  },
  static: {
    white: '#FFFFFF',
    black: '#000000',
  },
} as const;

export type GrayscaleScale = keyof typeof palette.grayscale;
export type BrandColor = keyof typeof palette.brand;
