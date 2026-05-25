import { useLenis } from 'lenis/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

/** 홈 Hero 박스 하단 기준 — 그 위쪽 케이크는 clip으로만 숨김 */
export function useHomeCakeBackgroundBounds() {
  const elementRef = useRef<HTMLElement | null>(null);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [clipTop, setClipTop] = useState(0);

  const measure = useCallback(() => {
    const element = elementRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();

    setClipTop(Math.max(0, rect.bottom));
  }, []);

  const targetRef = useCallback((element: HTMLElement | null) => {
    elementRef.current = element;

    setTargetElement(element);

    if (element) {
      measure();
    }
  }, [measure]);

  useEffect(() => {
    const handleResize = () => measure();

    window.addEventListener('resize', handleResize);

    if (!targetElement) {
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    const observer = new ResizeObserver(() => measure());

    observer.observe(targetElement);

    return () => {
      window.removeEventListener('resize', handleResize);

      observer.disconnect();
    };
  }, [measure, targetElement]);

  useLenis(() => {
    measure();
  });

  return {
    clipTop,
    targetRef,
  };
}
