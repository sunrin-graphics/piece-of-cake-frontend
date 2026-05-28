import { motion } from 'framer-motion';
import { type CSSProperties, type ReactNode, useRef } from 'react';
import { useInViewHysteresis } from '@/pages/Home/sections/shared/useInViewHysteresis';

const SPRING_EASE: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

function makeVariants(index: number) {
  return {
    hidden: {
      opacity: 0,
      y: 24,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: SPRING_EASE,
        delay: index * 0.12,
      },
    },
  };
}

type AnimatedInViewProps = {
  index?: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  inViewMargin?: string;
  exitMargin?: string;
};

export function AnimatedInView({
  index = 0,
  children,
  className,
  style,
  inViewMargin = '0px 0px -200px 0px',
  exitMargin = '0px 0px -80px 0px',
}: AnimatedInViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isActive = useInViewHysteresis(ref, {
    enterMargin: inViewMargin,
    exitMargin,
  });

  return (
    <motion.div
      ref={ref}
      variants={makeVariants(index)}
      initial='hidden'
      animate={isActive ? 'visible' : 'hidden'}
      className={className}
      style={{ willChange: 'opacity, transform, filter', ...style }}
    >
      {children}
    </motion.div>
  );
}
