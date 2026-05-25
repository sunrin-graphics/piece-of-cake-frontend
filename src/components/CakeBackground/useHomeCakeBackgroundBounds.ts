import { useLenis } from 'lenis/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

export function useHomeCakeBackgroundBounds() {
  const elementRef = useRef<HTMLElement | null>(null);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [topOffset, setTopOffset] = useState(0);

  const measure = useCallback(() => {
    const el = elementRef.current;

    if (!el) return;

    setTopOffset(Math.max(0, el.getBoundingClientRect().bottom));
  }, []);

  const targetRef = useCallback((element: HTMLElement | null) => {
    elementRef.current = element;

    setTargetElement(element);

    if (element) measure();
  }, [measure]);

  useEffect(() => {
    const onResize = () => measure();

    window.addEventListener('resize', onResize);

    if (!targetElement) {
      return () => window.removeEventListener('resize', onResize);
    }

    const observer = new ResizeObserver(onResize);

    observer.observe(targetElement);

    return () => {
      window.removeEventListener('resize', onResize);

      observer.disconnect();
    };
  }, [measure, targetElement]);

  useLenis(() => measure());

  return {
    topOffset, targetRef,
  };
}
