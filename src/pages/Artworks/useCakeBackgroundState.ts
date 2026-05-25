import {
  LEFT_COLUMN_PATTERN,
  PARALLAX,
  resolveColumnScale,
  resolvePatternTileHeight,
  resolveVisualTileHeight,
  RIGHT_COLUMN_PATTERN,
} from './background.config';
import {
  useDocumentHeight,
  useParallaxScroll,
  useViewportHeight,
  useViewportWidth,
} from './useParallaxScroll';

export function useCakeBackgroundState() {
  const scrollY = useParallaxScroll();
  const documentHeight = useDocumentHeight();
  const viewportHeight = useViewportHeight();
  const viewportWidth = useViewportWidth();
  const scale = resolveColumnScale(viewportWidth);
  const leftTileHeight = resolvePatternTileHeight(LEFT_COLUMN_PATTERN, 'left');
  const rightTileHeight = resolvePatternTileHeight(RIGHT_COLUMN_PATTERN, 'right');
  const leftVisualTileHeight = resolveVisualTileHeight(viewportWidth, LEFT_COLUMN_PATTERN, 'left');
  const rightVisualTileHeight = resolveVisualTileHeight(viewportWidth, RIGHT_COLUMN_PATTERN, 'right');
  const maxFactor = Math.max(PARALLAX.left, PARALLAX.right);
  const maxScroll = Math.max(documentHeight - viewportHeight, 0);
  const requiredTrackHeight = (maxScroll * maxFactor) + viewportHeight;

  const leftRepeatCount = Math.max(4,
    Math.ceil(requiredTrackHeight / leftVisualTileHeight) + 2);

  const rightRepeatCount = Math.max(4,
    Math.ceil(requiredTrackHeight / rightVisualTileHeight) + 2);

  return {
    scrollY,
    scale,
    leftRepeatCount,
    rightRepeatCount,
    leftTileHeight,
    rightTileHeight,
    viewportHeight,
  };
}
