import type { FC, SVGProps } from 'react';
import Cake01 from '@/assets/images/cake01.svg?react';
import Cake02 from '@/assets/images/cake02.svg?react';
import Cake03 from '@/assets/images/cake03.svg?react';
import Cake04 from '@/assets/images/cake04.svg?react';

export type CakeIcon = FC<SVGProps<SVGSVGElement>>;

export type CakePlacement = {
  id: string;
  Cake: CakeIcon;
  width: number;
  top: number;
  x: number;
  rotate: number;
};

export const TILE_HEIGHT = 800;

export const LEFT_COLUMN_PATTERN: CakePlacement[] = [
  {
    id: 'left-1', Cake: Cake01, width: 260, top: 20, x: -72, rotate: -18,
  },
  {
    id: 'left-2', Cake: Cake03, width: 128, top: 280, x: 72, rotate: 14,
  },
  {
    id: 'left-3', Cake: Cake02, width: 220, top: 480, x: -32, rotate: -10,
  },
  {
    id: 'left-4', Cake: Cake04, width: 148, top: 660, x: 40, rotate: 20,
  },
];

export const RIGHT_COLUMN_PATTERN: CakePlacement[] = [
  {
    id: 'right-1', Cake: Cake02, width: 240, top: 80, x: 64, rotate: 12,
  },
  {
    id: 'right-2', Cake: Cake01, width: 200, top: 320, x: -24, rotate: -16,
  },
  {
    id: 'right-3', Cake: Cake04, width: 120, top: 520, x: 80, rotate: 8,
  },
  {
    id: 'right-4', Cake: Cake03, width: 96, top: 700, x: 12, rotate: -22,
  },
];

export const PARALLAX = {
  left: 0.1,
  right: 0.55,
} as const;
