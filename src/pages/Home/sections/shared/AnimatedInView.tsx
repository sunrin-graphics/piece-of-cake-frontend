import { motion, useInView } from 'framer-motion';
import { useRef, type CSSProperties, type ReactNode } from 'react';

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
};

export function AnimatedInView({
  index = 0,
  children,
  className,
  style,
  inViewMargin = '0px 0px -200px 0px',
}: AnimatedInViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  const inView = useInView(ref, {
    once: false,
    margin: inViewMargin,
  });

  return (
    <motion.div
      ref={ref}
      variants={makeVariants(index)}
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
