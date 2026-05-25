import { createGlobalTheme } from '@vanilla-extract/css';
import { palette } from './palette';

export const colorVars = createGlobalTheme(':root', palette);
