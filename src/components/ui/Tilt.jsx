import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';

/** Subtle 3D tilt toward the cursor (max a few degrees). Wrap a card; keeps full height. */
export default function Tilt({ children, max = 4, className, style }) {
  const full = useMotionMode() === 'full';
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 20, mass: 0.5 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20, mass: 0.5 });

  const onMove = (e) => {
    if (!full || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className={className} style={{ perspective: 900, height: '100%', ...style }}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d', height: '100%' }}
      >
        {children}
      </motion.div>
    </div>
  );
}
