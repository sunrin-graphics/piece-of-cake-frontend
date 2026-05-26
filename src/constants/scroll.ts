export const MAP_ROOT_SELECTOR = '[data-map-root]';

export function shouldPreventLenisScroll(node: HTMLElement) {
  return node.closest(MAP_ROOT_SELECTOR) != null;
}
