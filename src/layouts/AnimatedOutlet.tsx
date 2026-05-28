import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router';

const PAGE_EASE: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
    filter: 'blur(3px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: 'blur(2px)',
  },
};

export function AnimatedOutlet() {
  const location = useLocation();
  const outlet = useOutlet();
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [location.pathname, lenis]);

  return (
    <AnimatePresence
      mode='wait'
      initial={false}
    >
      <motion.div
        key={location.pathname}
        animate='animate'
        exit='exit'
        initial='initial'
        style={{ width: '100%', willChange: 'opacity, transform, filter' }}
        variants={pageVariants}
        transition={{
          duration: 0.35,
          ease: PAGE_EASE,
        }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  );
}
