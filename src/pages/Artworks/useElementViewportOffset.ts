import type { RefObject } from 'react';
import { useLayoutEffect, useState } from 'react';
import { useParallaxScroll } from './useParallaxScroll';

export function useElementViewportOffset(elementRef: RefObject<HTMLElement | null>) {
  const scrollY = useParallaxScroll();

  const [offset, setOffset] = useState({
    top: 0,
    left: 0,
  });

  useLayoutEffect(() => {
    const update = () => {
      const rect = elementRef.current?.getBoundingClientRect();

      if (rect == null) {
        return;
      }

      setOffset({
        top: rect.top,
        left: rect.left,
      });
    };

    update();

    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('resize', update);
    };
  }, [elementRef, scrollY]);

  return offset;
}
