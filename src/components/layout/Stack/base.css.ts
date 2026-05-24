import { style } from '@vanilla-extract/css';
import { appLayer } from '@/styles/layers.css.ts';

export const stackBase = style({ '@layer': { [appLayer]: {
  display: 'flex',
  boxSizing: 'border-box',
} } });
