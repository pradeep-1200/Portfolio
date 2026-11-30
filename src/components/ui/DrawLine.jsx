import { motion } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE } from '../../lib/motion';

/** 1px hairline that draws left to right. Needs a parent with variants hidden/show. */
export default function DrawLine({ delay = 0, duration = 1, origin = 'left', style, className }) {
  const mode = useMotionMode();
  const full = mode === 'full';
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      style={{
        display: 'block',
        height: 1,
        width: '100%',
        background: 'var(--line-strong)',
        transformOrigin: origin,
        ...style,
      }}
      variants={{
        hidden: { scaleX: full ? 0 : 1, opacity: full ? 1 : 0 },
        show: { scaleX: 1, opacity: 1, transition: { duration, delay, ease: EASE.inOut } },
      }}
    />
  );
}
