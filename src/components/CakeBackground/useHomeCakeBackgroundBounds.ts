import { useLenis } from 'lenis/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useBreakpoint } from '@/components/layout/Stack/utils/useBreakpoint';

export function useHomeCakeBackgroundBounds() {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'mobile';
  const elementRef = useRef<HTMLElement | null>(null);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [topOffset, setTopOffset] = useState(0);

  const measure = useCallback(() => {
    if (isMobile) return;

    const el = elementRef.current;

    if (!el) return;

    setTopOffset(Math.max(0, el.getBoundingClientRect().bottom));
  }, [isMobile]);

  const targetRef = useCallback((element: HTMLElement | null) => {
    elementRef.current = element;

    setTargetElement(element);

    if (element) measure();
  }, [measure]);

  useEffect(() => {
    if (isMobile) return;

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
  }, [isMobile, measure, targetElement]);

  useLenis(() => {
    if (isMobile) return;

    measure();
  });

  return {
    topOffset, targetRef,
  };
}
