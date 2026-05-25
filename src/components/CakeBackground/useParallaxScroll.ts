import { useLenis } from 'lenis/react';
import { useEffect, useState } from 'react';

export function useParallaxScroll() {
  const [scrollY, setScrollY] = useState(0);

  useLenis(lenis => {
    setScrollY(lenis.scroll);
  });

  return scrollY;
}

export function useDocumentHeight() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const update = () => {
      setHeight(document.documentElement.scrollHeight);
    };

    update();

    window.addEventListener('resize', update);

    const observer = new ResizeObserver(update);

    observer.observe(document.body);

    return () => {
      window.removeEventListener('resize', update);

      observer.disconnect();
    };
  }, []);

  return height;
}

export function useViewportHeight() {
  const [height, setHeight] = useState(() => typeof window === 'undefined' ? 0 : window.innerHeight);

  useEffect(() => {
    const update = () => {
      setHeight(window.innerHeight);
    };

    update();

    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('resize', update);
    };
  }, []);

  return height;
}

export function useViewportWidth() {
  const [width, setWidth] = useState(() => typeof window === 'undefined' ? 0 : window.innerWidth);

  useEffect(() => {
    const update = () => {
      setWidth(window.innerWidth);
    };

    update();

    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('resize', update);
    };
  }, []);

  return width;
}
