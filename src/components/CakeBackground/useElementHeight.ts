import type { RefObject } from 'react';
import { useLayoutEffect, useState } from 'react';

export function useElementHeight(elementRef: RefObject<HTMLElement | null>) {
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const element = elementRef.current;

    if (element == null) {
      return;
    }

    const update = () => {
      setHeight(element.getBoundingClientRect().height);
    };

    update();

    const observer = new ResizeObserver(update);

    observer.observe(element);

    window.addEventListener('resize', update);

    return () => {
      observer.disconnect();

      window.removeEventListener('resize', update);
    };
  }, [elementRef]);

  return height;
}
