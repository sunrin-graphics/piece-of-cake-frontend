import { useInView } from 'framer-motion';
import { type RefObject, useEffect, useState } from 'react';

type UseInViewHysteresisOptions = {
  enterMargin?: string;
  exitMargin?: string;
};

export function useInViewHysteresis(ref: RefObject<Element | null>,
  { enterMargin = '0px 0px -200px 0px', exitMargin = '0px 0px -80px 0px' }: UseInViewHysteresisOptions = {}) {
  const inEnterZone = useInView(ref, { margin: enterMargin as never });
  const inExitZone = useInView(ref, { margin: exitMargin as never });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (inEnterZone) {
      setIsActive(true);
    } else if (!inExitZone) {
      setIsActive(false);
    }
  }, [inEnterZone, inExitZone]);

  return isActive;
}
