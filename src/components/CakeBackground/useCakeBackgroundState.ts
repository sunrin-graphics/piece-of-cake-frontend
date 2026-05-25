import {
  PARALLAX,
  resolveColumnPatterns,
  resolveColumnScale,
  resolvePatternTileHeight,
  resolveVisualTileHeight,
} from './config';
import {
  useDocumentHeight,
  useViewportHeight,
  useViewportWidth,
} from './useParallaxScroll';

export function useCakeBackgroundState() {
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
  const trackHeight = (Math.max(documentHeight - viewportHeight, 0) * maxFactor) + viewportHeight;

  const leftRepeatCount = Math.max(4,
    Math.ceil(trackHeight / leftVisualTileHeight) + 2);

  const rightRepeatCount = Math.max(4,
    Math.ceil(trackHeight / rightVisualTileHeight) + 2);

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
