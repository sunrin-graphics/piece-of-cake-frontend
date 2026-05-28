import { useInView } from 'framer-motion';
import { type RefObject, useState } from 'react';

type UseInViewHysteresisOptions = {
  enterMargin?: string;
  exitMargin?: string;
};

export function useInViewHysteresis(ref: RefObject<Element | null>,
  { enterMargin = '0px 0px -200px 0px', exitMargin = '0px 0px -80px 0px' }: UseInViewHysteresisOptions = {}) {
  const inEnterZone = useInView(ref, { margin: enterMargin as never });
  const inExitZone = useInView(ref, { margin: exitMargin as never });
  const [isActive, setIsActive] = useState(false);

  if (inEnterZone) {
    if (!isActive) setIsActive(true);
  } else if (!inExitZone && isActive) {
    setIsActive(false);
  }

  return isActive;
}
