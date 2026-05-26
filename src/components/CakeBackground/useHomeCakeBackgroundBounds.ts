import { useLenis } from 'lenis/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useBreakpoint } from '@/components/layout/Stack/utils/useBreakpoint';

export interface HeroOverlayRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function useHomeCakeBackgroundBounds() {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'mobile';
  const elementRef = useRef<HTMLElement | null>(null);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [topOffset, setTopOffset] = useState(0);
  const [overlayRect, setOverlayRect] = useState<HeroOverlayRect | null>(null);

  const measure = useCallback(() => {
    if (isMobile) return;

    const el = elementRef.current;

    if (!el) return;

    const rect = el.getBoundingClientRect();

    setTopOffset(Math.max(0, rect.bottom));

    // heroWrapper 안의 .hero div (첫 번째 자식)
    const heroBox = el.firstElementChild as HTMLElement | null;

    if (heroBox) {
      const heroRect = heroBox.getBoundingClientRect();

      setOverlayRect({
        top: heroRect.top,
        left: heroRect.left,
        width: heroRect.width,
        height: heroRect.height,
      });
    }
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
  }, [
    isMobile, measure, targetElement,
  ]);

  useLenis(() => {
    if (isMobile) return;

    measure();
  });

  return {
    topOffset, targetRef, overlayRect,
  };
}
