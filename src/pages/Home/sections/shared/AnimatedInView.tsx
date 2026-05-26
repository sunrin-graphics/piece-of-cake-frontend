import { motion } from 'framer-motion';
import { type CSSProperties, type ReactNode, useRef } from 'react';
import { useInViewHysteresis } from '@/pages/Home/sections/shared/useInViewHysteresis';

const EASE: [number, number, number, number] = [
  0.25, 0.46, 0.45, 0.94,
];

function makeVariants(index: number) {
  return {
    hidden: {
      opacity: 0,
      y: -10,
      filter: 'blur(3px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: EASE,
        delay: index * 0.2,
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
      style={style}
    >
      {children}
    </motion.div>
  );
}
