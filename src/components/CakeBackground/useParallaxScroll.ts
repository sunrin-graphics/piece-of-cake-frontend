import { useEffect, useState } from 'react';

export function useDocumentHeight() {
  const [height, setHeight] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.scrollHeight : 0,
  );

  useEffect(() => {
    let lastReported = document.documentElement.scrollHeight;
    setHeight(lastReported);

    const THRESHOLD = 200;

    const update = () => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - lastReported) >= THRESHOLD) {
        lastReported = h;
        setHeight(h);
      }
    };

    window.addEventListener('resize', update);

    let timer: ReturnType<typeof setTimeout> | null = null;

    const observer = new ResizeObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(update, 200);
    });

    observer.observe(document.body);

    return () => {
      window.removeEventListener('resize', update);

      if (timer) clearTimeout(timer);

      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
