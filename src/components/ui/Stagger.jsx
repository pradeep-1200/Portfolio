import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE, DUR } from '../../lib/motion';

// eslint-disable-next-line react-refresh/only-export-components
export function buildItemVariants(mode, { x = 0, y = 20, scale = 0.985 } = {}) {
  if (mode !== 'full') {
    return {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.3 } },
    };
  }
  return {
    hidden: { opacity: 0, x, y, scale },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: DUR.reveal, ease: EASE.out },
    },
  };
}

// eslint-disable-next-line react-refresh/only-export-components
export function useItemVariants(opts) {
  const mode = useMotionMode();
  const { x, y, scale } = opts || {};
  return useMemo(() => buildItemVariants(mode, { x, y, scale }), [mode, x, y, scale]);
}

/** Parent: reveals once when ~12% is visible, then staggers its children. */
export function Stagger({
  step = 0.07,
  delay = 0,
  amount = 0.12,
  children,
  ...rest
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Child of <Stagger>. For cards use: <SpotlightCard as={motion.div} variants={useItemVariants()} /> */
export function Item({ x, y, scale, children, ...rest }) {
  const variants = useItemVariants({ x, y, scale });
  return (
    <motion.div variants={variants} {...rest}>
      {children}
    </motion.div>
  );
}
