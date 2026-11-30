import { motion } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE, DUR } from '../../lib/motion';

export default function Reveal({ children, delay = 0, className = '', style, y = 18, ...rest }) {
  const mode = useMotionMode();
  const full = mode === 'full';
  return (
    <motion.div
      initial={full ? { opacity: 0, y } : { opacity: 0 }}
      whileInView={full ? { opacity: 1, y: 0 } : { opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: full ? DUR.reveal : 0.3, delay, ease: EASE.out }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
