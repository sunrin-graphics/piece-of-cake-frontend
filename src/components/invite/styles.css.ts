import { style } from '@vanilla-extract/css';

export const cakeHeader = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  marginBottom: -1,
});

export const letterFrameContainer = style({ borderRadius: '0 0 12px 12px' });

export const frame = style({
  backgroundColor: '#E9BA63',
  borderRadius: 8,
  padding: 8,
  width: '100%',
});

export const frameInnerLogo = style({
  backgroundColor: '#EED583',
  borderRadius: 8,
  padding: 16,
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
});

export const frameInner = style({
  backgroundColor: '#EED583',
  borderRadius: 8,
  gap: 12,
  padding: 12,
  width: '100%',
});
