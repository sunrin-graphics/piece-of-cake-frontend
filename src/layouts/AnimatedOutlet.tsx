import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router';

const PAGE_EASE: [number, number, number, number] = [
  0.25, 0.46, 0.45, 0.94,
];

const pageVariants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -6,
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
        style={{ width: '100%' }}
        transition={{
          duration: 0.22,
          ease: PAGE_EASE,
        }}
        variants={pageVariants}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  );
}
