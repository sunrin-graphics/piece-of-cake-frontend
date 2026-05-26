import { colorVars } from '@/styles/theme/colors.css';

import { keyframes, style } from '@vanilla-extract/css';

const DURATION = '220ms';
const EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

const toastEnter = keyframes({
  from: {
    opacity: 0,
    transform: 'translate(-50%, 16px)',
  },
  to: {
    opacity: 1,
    transform: 'translate(-50%, 0)',
  },
});

const toastExit = keyframes({
  from: {
    opacity: 1,
    transform: 'translate(-50%, 0)',
  },
  to: {
    opacity: 0,
    transform: 'translate(-50%, 16px)',
  },
});

export const toast = style({
  position: 'fixed',
  left: '50%',
  bottom: 72,
  zIndex: 300,
  paddingBlock: 12,
  paddingInline: 20,
  borderRadius: 100,
  backgroundColor: colorVars.brand.brownie,
  outline: `2px solid ${colorVars.brand.cherishCherry}`,
  boxShadow: '0 8px 24px rgba(47, 22, 17, 0.24)',
  animation: `${toastEnter} ${DURATION} ${EASING} both`,
});

export const toastClosing = style({
  animation: `${toastExit} ${DURATION} ${EASING} both`,
});
