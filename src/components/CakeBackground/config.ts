import cake01 from '@/assets/images/cake01.png';
import cake02 from '@/assets/images/cake02.png';
import cake03 from '@/assets/images/cake03.png';
import cake04 from '@/assets/images/cake04.png';
import { BREAKPOINTS } from '@/components/layout/Stack/utils/breakpoints';

export const Cake01 = cake01;
export const Cake02 = cake02;
export const Cake03 = cake03;
export const Cake04 = cake04;

export type CakeImage = string;

const CAKE_VIEWBOX = new Map<CakeImage, {
  width: number; height: number;
}>([
  [
    cake01, {
      width: 939, height: 842,
    },
  ],
  [
    cake02, {
      width: 454, height: 541,
    },
  ],
  [
    cake03, {
      width: 321, height: 232,
    },
  ],
  [
    cake04, {
      width: 414, height: 300,
    },
  ],
]);

export type CakePlacement = {
  id: string;
  Cake: CakeImage;
  widthPercent: number;
  topPercent: number;
  xPercent: number;
  rotate: number;
  flip?: boolean;
  offsetTopPercent?: number;
  parallaxFactor?: number;
};

export function resolveCakeInnerTransform(options: {
  offsetTopPercent?: number;
  flip?: boolean;
}) {
  const transforms: string[] = [];

  if (options.offsetTopPercent != null) {
    transforms.push(`translateY(${options.offsetTopPercent}%)`);
  }

  if (options.flip) {
    transforms.push('scaleX(-1)');
  }

  return transforms.length > 0 ? transforms.join(' ') : undefined;
}

export const TILE_HEIGHT_VH = 80;

/** Figma 기준 뷰포트 — 이 좌표계 안에서 % 배치 후 컬럼 너비에 맞춰 균일 scale */
export const DESIGN_VIEWPORT = {
  width: 1440,
  height: 900,
} as const;

export const DESIGN_COLUMN_WIDTH = DESIGN_VIEWPORT.width / 2;
export const DESIGN_TILE_HEIGHT = DESIGN_VIEWPORT.height * (TILE_HEIGHT_VH / 100);

export function resolvePercent(value: number) {
  return `${value}%`;
}

/** 태블릿 이하: 선형 축소 대신 최소 스케일을 두고 overflow로 가장자리 장식처럼 크롭 */
export function resolveColumnScale(viewportWidth: number) {
  const linearScale = (viewportWidth * 0.5) / DESIGN_COLUMN_WIDTH;

  if (viewportWidth < BREAKPOINTS.tablet) {
    const mobileFloorScale = (BREAKPOINTS.tablet * 0.5) / DESIGN_COLUMN_WIDTH;

    return Math.max(linearScale, mobileFloorScale);
  }

  return linearScale;
}

export function resolveColumnPatterns(viewportWidth: number) {
  if (viewportWidth < BREAKPOINTS.tablet) {
    return {
      left: LEFT_COLUMN_PATTERN_MOBILE,
      right: RIGHT_COLUMN_PATTERN_MOBILE,
    };
  }

  return {
    left: LEFT_COLUMN_PATTERN,
    right: RIGHT_COLUMN_PATTERN,
  };
}

function resolveRotatedMaxYFromTopLeft(width: number, height: number, rotateDeg: number) {
  const rad = rotateDeg * (Math.PI / 180);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const corners = [
    {
      x: 0, y: 0,
    },
    {
      x: width, y: 0,
    },
    {
      x: width, y: height,
    },
    {
      x: 0, y: height,
    },
  ];

  return Math.max(...corners.map(({ x, y }) => (y * cos) - (x * sin)));
}

function resolveRotatedMaxYFromTopRight(width: number, height: number, rotateDeg: number) {
  const rad = rotateDeg * (Math.PI / 180);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const corners = [
    {
      x: 0, y: 0,
    },
    {
      x: width, y: 0,
    },
    {
      x: width, y: height,
    },
    {
      x: 0, y: height,
    },
  ];

  return Math.max(...corners.map(({ x, y }) => (y * cos) - ((x - width) * sin)));
}

function resolveRotatedMinYFromTopLeft(width: number, height: number, rotateDeg: number) {
  const rad = rotateDeg * (Math.PI / 180);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const corners = [
    {
      x: 0,
      y: 0,
    },
    {
      x: width,
      y: 0,
    },
    {
      x: width,
      y: height,
    },
    {
      x: 0,
      y: height,
    },
  ];

  return Math.min(...corners.map(({ x, y }) => (y * cos) - (x * sin)));
}

function resolveRotatedMinYFromTopRight(width: number, height: number, rotateDeg: number) {
  const rad = rotateDeg * (Math.PI / 180);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const corners = [
    {
      x: 0,
      y: 0,
    },
    {
      x: width,
      y: 0,
    },
    {
      x: width,
      y: height,
    },
    {
      x: 0,
      y: height,
    },
  ];

  return Math.min(...corners.map(({ x, y }) => (y * cos) - ((x - width) * sin)));
}

function resolveCakeDimensions(placement: CakePlacement) {
  const viewBox = CAKE_VIEWBOX.get(placement.Cake);

  if (viewBox == null) {
    return null;
  }

  const width = (placement.widthPercent / 100) * DESIGN_COLUMN_WIDTH;
  const height = width * (viewBox.height / viewBox.width);

  return {
    width,
    height,
  };
}

export function resolvePlacementTop(topPercent: number) {
  return (topPercent / 100) * DESIGN_TILE_HEIGHT;
}

function resolvePlacementBottom(placement: CakePlacement,
  align: 'left' | 'right') {
  const dimensions = resolveCakeDimensions(placement);

  if (dimensions == null) {
    return 0;
  }

  const { width, height } = dimensions;
  const top = resolvePlacementTop(placement.topPercent);

  const rotatedMaxY = align === 'left'
    ? resolveRotatedMaxYFromTopLeft(width, height, placement.rotate)
    : resolveRotatedMaxYFromTopRight(width, height, placement.rotate);

  const offsetY = placement.offsetTopPercent != null
    ? (placement.offsetTopPercent / 100) * height
    : 0;

  return top + rotatedMaxY + Math.max(0, offsetY);
}

function resolvePlacementTopOverflow(placement: CakePlacement,
  align: 'left' | 'right') {
  const dimensions = resolveCakeDimensions(placement);

  if (dimensions == null) {
    return 0;
  }

  const { width, height } = dimensions;
  const top = resolvePlacementTop(placement.topPercent);

  const rotatedMinY = align === 'left'
    ? resolveRotatedMinYFromTopLeft(width, height, placement.rotate)
    : resolveRotatedMinYFromTopRight(width, height, placement.rotate);

  const offsetY = placement.offsetTopPercent != null
    ? (placement.offsetTopPercent / 100) * height
    : 0;

  const visualTop = top + rotatedMinY + offsetY;

  return Math.max(0, -visualTop);
}

/** 패턴 케이크가 모두 들어간 뒤 다음 타일이 시작되도록 타일 높이 계산 */
export function resolvePatternTileHeight(pattern: CakePlacement[],
  align: 'left' | 'right') {
  const maxBottom = pattern.reduce((max, placement) => {
    return Math.max(max, resolvePlacementBottom(placement, align));
  }, DESIGN_TILE_HEIGHT);

  const topOverflow = pattern.reduce((max, placement) => {
    return Math.max(max, resolvePlacementTopOverflow(placement, align));
  }, 0);

  return Math.max(DESIGN_TILE_HEIGHT, maxBottom + topOverflow);
}

export function resolveVisualTileHeight(viewportWidth: number, pattern: CakePlacement[], align: 'left' | 'right') {
  return resolvePatternTileHeight(pattern, align) * resolveColumnScale(viewportWidth);
}

/*
 * 컬럼 기본 속도. 각 케이크는 parallaxFactor로 개별 속도를 가짐.
 * 큰 케이크(가까운 느낌) → 느림, 작은 케이크(먼 느낌) → 빠름
 */
export const LEFT_COLUMN_PATTERN: CakePlacement[] = [
  {
    id: 'left-1',
    Cake: Cake01,
    widthPercent: 90,
    topPercent: 0,
    xPercent: -24,
    rotate: -8,
    offsetTopPercent: -12,
    parallaxFactor: 0.37,
  },
  {
    id: 'left-2',
    Cake: Cake01,
    widthPercent: 48,
    topPercent: 100,
    xPercent: 42,
    rotate: -140,
    flip: true,
    parallaxFactor: 0.50,
  },
  {
    id: 'left-3',
    Cake: Cake03,
    widthPercent: 36,
    topPercent: 44,
    xPercent: -8,
    rotate: 30,
    flip: true,
    parallaxFactor: 0.52,
  },
  {
    id: 'left-4',
    Cake: Cake04,
    widthPercent: 42,
    topPercent: 68,
    xPercent: -8,
    rotate: 24,
    flip: true,
    parallaxFactor: 0.43,
  },
  {
    id: 'left-5',
    Cake: Cake01,
    widthPercent: 34,
    topPercent: 100,
    xPercent: -12,
    rotate: -4,
    parallaxFactor: 0.40,
  },
  {
    id: 'left-6',
    Cake: Cake04,
    widthPercent: 40,
    topPercent: 130,
    xPercent: -16,
    rotate: -24,
    flip: true,
    parallaxFactor: 0.48,
  },
  {
    id: 'left-7',
    Cake: Cake02,
    widthPercent: 40,
    topPercent: 146,
    xPercent: 8,
    rotate: 28,
    flip: true,
    parallaxFactor: 0.45,
  },
  {
    id: 'left-8',
    Cake: Cake03,
    widthPercent: 36,
    topPercent: 200,
    xPercent: 0,
    rotate: 28,
    flip: true,
    parallaxFactor: 0.51,
  },
  {
    id: 'left-9',
    Cake: Cake04,
    widthPercent: 28,
    topPercent: 208,
    xPercent: -16,
    rotate: -16,
    flip: true,
    parallaxFactor: 0.39,
  },
];

export const RIGHT_COLUMN_PATTERN: CakePlacement[] = [
  {
    id: 'right-1',
    Cake: Cake04,
    widthPercent: 48,
    topPercent: 10,
    xPercent: -12,
    rotate: 16,
    parallaxFactor: 0.50,
  },
  {
    id: 'right-2',
    Cake: Cake02,
    widthPercent: 38,
    topPercent: 28,
    xPercent: 8,
    rotate: -36,
    parallaxFactor: 0.58,
  },
  {
    id: 'right-3',
    Cake: Cake03,
    widthPercent: 32,
    topPercent: 84,
    xPercent: 0,
    rotate: -36,
    parallaxFactor: 0.61,
  },
  {
    id: 'right-4',
    Cake: Cake04,
    widthPercent: 24,
    topPercent: 80,
    xPercent: -6,
    rotate: 4,
    parallaxFactor: 0.62,
  },
  {
    id: 'right-5',
    Cake: Cake01,
    widthPercent: 48,
    topPercent: 108,
    xPercent: -12,
    rotate: 8,
    flip: true,
    parallaxFactor: 0.48,
  },
  {
    id: 'right-6',
    Cake: Cake01,
    widthPercent: 36,
    topPercent: 180,
    xPercent: 20,
    rotate: 132,
    parallaxFactor: 0.55,
  },
  {
    id: 'right-7',
    Cake: Cake03,
    widthPercent: 32,
    topPercent: 160,
    xPercent: -6,
    rotate: -28,
    parallaxFactor: 0.60,
  },
  {
    id: 'right-8',
    Cake: Cake04,
    widthPercent: 36,
    topPercent: 178,
    xPercent: -4,
    rotate: -28,
    parallaxFactor: 0.57,
  },
  {
    id: 'right-9',
    Cake: Cake01,
    widthPercent: 36,
    topPercent: 200,
    xPercent: -10,
    rotate: 8,
    flip: true,
    parallaxFactor: 0.52,
  },
];

/** 모바일: 케이크 수 줄이고 크게 배치 (좁은 컬럼에서 겹침·축소 느낌 완화) */
export const LEFT_COLUMN_PATTERN_MOBILE: CakePlacement[] = [
  {
    id: 'left-m1',
    Cake: Cake01,
    widthPercent: 100,
    topPercent: 0,
    xPercent: -18,
    rotate: -8,
    offsetTopPercent: -8,
    parallaxFactor: 0.37,
  },
  {
    id: 'left-m2',
    Cake: Cake04,
    widthPercent: 58,
    topPercent: 52,
    xPercent: -6,
    rotate: 20,
    flip: true,
    parallaxFactor: 0.43,
  },
  {
    id: 'left-m3',
    Cake: Cake02,
    widthPercent: 52,
    topPercent: 92,
    xPercent: 8,
    rotate: 24,
    flip: true,
    parallaxFactor: 0.45,
  },
];

export const RIGHT_COLUMN_PATTERN_MOBILE: CakePlacement[] = [
  {
    id: 'right-m1',
    Cake: Cake04,
    widthPercent: 58,
    topPercent: 6,
    xPercent: -8,
    rotate: 12,
    parallaxFactor: 0.50,
  },
  {
    id: 'right-m2',
    Cake: Cake01,
    widthPercent: 62,
    topPercent: 48,
    xPercent: -12,
    rotate: 6,
    flip: true,
    parallaxFactor: 0.48,
  },
  {
    id: 'right-m3',
    Cake: Cake02,
    widthPercent: 50,
    topPercent: 96,
    xPercent: 4,
    rotate: -28,
    parallaxFactor: 0.55,
  },
];

// 컬럼 기본 속도 (개별 케이크의 deviation 기준점)
export const PARALLAX = {
  left: 0.45,
  right: 0.55,
} as const;
