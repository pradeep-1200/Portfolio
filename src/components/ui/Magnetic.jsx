import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';

/** Wrap a button/link: it leans a few pixels toward the cursor, then springs back. */
export default function Magnetic({ children, strength = 0.28, radius = 48, className, style }) {
  const full = useMotionMode() === 'full';
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const clamp = (v) => Math.max(-radius, Math.min(radius, v));

  const onMove = (e) => {
    if (!full || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(clamp(e.clientX - (r.left + r.width / 2)) * strength);
    y.set(clamp(e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ display: 'inline-block', x: sx, y: sy, ...style }}
    >
      {children}
    </motion.div>
  );
}
