import { motion, useScroll, useSpring } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE } from '../../lib/motion';

/*
 * Geometry: each Experience row is `grid md:grid-cols-[200px_1fr] md:gap-8`,
 * so the middle of the gap is at x = 200 + 32/2 = 216px from the row's left edge.
 */
const RAIL_X = 216;

/** Vertical rail that fills with the accent colour as you scroll through the rows. */
export function TimelineRail({ containerRef }) {
  const full = useMotionMode() === 'full';
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <div
      aria-hidden="true"
      className="hidden md:block"
      style={{ position: 'absolute', left: RAIL_X, top: 0, bottom: 0, width: 1, background: 'var(--line)' }}
    >
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(var(--accent), rgba(94,234,212,0.2))',
          transformOrigin: 'top',
          scaleY: full ? scaleY : 1,
        }}
      />
    </div>
  );
}

/** Put inside each row (the row needs `position: relative`). */
export function TimelineDot() {
  return (
    <motion.span
      aria-hidden="true"
      className="hidden md:block"
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.4, ease: EASE.out }}
      style={{
        position: 'absolute',
        left: RAIL_X - 4,
        top: 12,
        width: 9,
        height: 9,
        borderRadius: 2,
        border: '1px solid var(--accent)',
        background: 'var(--bg-primary)',
      }}
    />
  );
}
