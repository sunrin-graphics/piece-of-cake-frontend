import { useRef } from 'react';
import {
  PARALLAX,
  resolveColumnPatterns,
  resolveColumnScale,
  resolvePatternTileHeight,
  resolveVisualTileHeight,
} from './config';
import { useDocumentHeight, useViewportHeight, useViewportWidth } from './useParallaxScroll';

type UseCakeBackgroundStateOptions = {
  fillHeight?: number;
  parallax?: boolean;
};

const MAX_REPEAT_COUNT = 6;

export function useCakeBackgroundState(options: UseCakeBackgroundStateOptions = {}) {
  const parallax = options.parallax ?? true;
  const fillHeight = options.fillHeight;
  const documentHeight = useDocumentHeight();
  const viewportHeight = useViewportHeight();
  const viewportWidth = useViewportWidth();
  const { left: leftPattern, right: rightPattern } = resolveColumnPatterns(viewportWidth);
  const scale = resolveColumnScale(viewportWidth);
  const leftTileHeight = resolvePatternTileHeight(leftPattern, 'left');
  const rightTileHeight = resolvePatternTileHeight(rightPattern, 'right');
  const leftVisualTileHeight = resolveVisualTileHeight(viewportWidth, leftPattern, 'left');
  const rightVisualTileHeight = resolveVisualTileHeight(viewportWidth, rightPattern, 'right');
  const maxFactor = Math.max(PARALLAX.left, PARALLAX.right);

  const trackHeight = parallax
    ? (Math.max(documentHeight - viewportHeight, 0) * maxFactor) + viewportHeight
    : Math.max(fillHeight ?? viewportHeight, viewportHeight);

  const rawLeft = Math.min(MAX_REPEAT_COUNT, Math.max(parallax ? 4 : 2,
    Math.ceil(trackHeight / leftVisualTileHeight) + (parallax ? 2 : 1)));

  const rawRight = Math.min(MAX_REPEAT_COUNT, Math.max(parallax ? 4 : 2,
    Math.ceil(trackHeight / rightVisualTileHeight) + (parallax ? 2 : 1)));

  const prevLeftRef = useRef(rawLeft);
  const prevRightRef = useRef(rawRight);

  const leftRepeatCount = Math.max(prevLeftRef.current, rawLeft);
  const rightRepeatCount = Math.max(prevRightRef.current, rawRight);

  prevLeftRef.current = leftRepeatCount;
  prevRightRef.current = rightRepeatCount;

  return {
    scale,
    leftPattern,
    rightPattern,
    leftRepeatCount,
    rightRepeatCount,
    leftTileHeight,
    rightTileHeight,
    viewportHeight,
  };
}
