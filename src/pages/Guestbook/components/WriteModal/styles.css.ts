import { colorVars } from '@/styles/theme/colors.css';

import { globalStyle, keyframes, style } from '@vanilla-extract/css';

const DURATION = '220ms';
const EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

const overlayEnter = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const overlayExit = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
});

const modalEnter = keyframes({
  from: {
    opacity: 0, transform: 'translateY(10px) scale(0.97)',
  },
  to: {
    opacity: 1, transform: 'translateY(0) scale(1)',
  },
});

const modalExit = keyframes({
  from: {
    opacity: 1, transform: 'translateY(0) scale(1)',
  },
  to: {
    opacity: 0, transform: 'translateY(10px) scale(0.97)',
  },
});

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 200,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 16,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  animation: `${overlayEnter} ${DURATION} ${EASING} both`,
});

export const overlayClosing = style({ animation: `${overlayExit} ${DURATION} ${EASING} both` });

export const modal = style({
  width: '100%',
  maxWidth: 560,
  backgroundColor: colorVars.brand.brownie,
  borderRadius: 12,
  padding: 16,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  animation: `${modalEnter} ${DURATION} ${EASING} both`,
});

export const modalClosing = style({ animation: `${modalExit} ${DURATION} ${EASING} both` });

export const titleRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const closeButton = style({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: colorVars.static.white,
  transition: 'opacity 0.15s ease',
  selectors: {
    '&:hover': { opacity: 0.7 },
    '&:active': { opacity: 0.4 },
  },
});

export const textareaBox = style({
  backgroundColor: colorVars.brand.chocolate,
  borderRadius: 8,
  border: `1px solid ${colorVars.brand.chocolate}`,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

export const textarea = style({
  width: '100%',
  minHeight: 180,
  padding: 12,
  backgroundColor: 'transparent',
  border: 'none',
  outline: 'none',
  resize: 'none',
  color: colorVars.grayscale[100],
  fontFamily: 'inherit',
  fontSize: 'inherit',
});

globalStyle(`${textarea}::placeholder`, { color: colorVars.grayscale[50] });

export const letterCount = style({
  textAlign: 'right',
  padding: '0 8px 8px',
  color: colorVars.grayscale[65],
});

export const bottomRow = style({
  display: 'flex',
  gap: 8,
  alignItems: 'stretch',
});

export const nameInputBox = style({
  flex: 1,
  backgroundColor: colorVars.brand.chocolate,
  borderRadius: 8,
  border: `1px solid ${colorVars.brand.chocolate}`,
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'stretch',
});

export const nameInput = style({
  width: '100%',
  padding: 12,
  backgroundColor: 'transparent',
  border: 'none',
  outline: 'none',
  color: colorVars.grayscale[100],
  fontFamily: 'inherit',
  fontSize: 'inherit',
});

globalStyle(`${nameInput}::placeholder`, { color: colorVars.grayscale[50] });

const spin = keyframes({
  from: { transform: 'rotate(0deg)' },
  to: { transform: 'rotate(360deg)' },
});

export const spinner = style({ animation: `${spin} 0.8s linear infinite` });

export const submitButton = style({
  position: 'relative',
  flexShrink: 0,
  paddingBlock: 8,
  paddingInline: 16,
  borderRadius: 8,
  backgroundColor: colorVars.brand.cherishCherry,
  border: 'none',
  cursor: 'pointer',
  overflow: 'hidden',
  transition: 'transform 0.2s ease',
  '::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    pointerEvents: 'none',
    backgroundColor: 'transparent',
    transition: 'background-color 0.2s ease',
  },
  selectors: {
    '&:hover': { transform: 'scale(1.05)' },
    '&:active': { transform: 'scale(0.95)' },
    '&:hover::before': { backgroundColor: 'rgba(47, 22, 17, 0.1)' },
    '&:active::before': { backgroundColor: 'rgba(47, 22, 17, 0.2)' },
  },
});

export const submitButtonPending = style({
  cursor: 'not-allowed',
  pointerEvents: 'none',
  opacity: 0.7,
  selectors: {
    '&:hover': { transform: 'none' },
    '&:active': { transform: 'none' },
  },
});
