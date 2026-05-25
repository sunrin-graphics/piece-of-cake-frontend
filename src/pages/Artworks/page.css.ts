import { keyframes, style } from '@vanilla-extract/css';

export const page = style({ position: 'relative' });

export const content = style({
  position: 'relative',
  zIndex: 1,
});

const spin = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' },
});

export const statusState = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  width: '100%',
  minHeight: '200px',
});

export const spinner = style({ animation: `${spin} 1s linear infinite` });
