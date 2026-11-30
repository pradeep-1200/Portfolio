import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useRef } from 'react';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE } from '../lib/motion';

const ITEMS = [
  'React', 'Node.js', 'Express', 'MongoDB', 'Flutter', 'Firebase', 'PostgreSQL', 'Prisma',
  'TypeScript', 'Rust', 'Tauri', 'Python', 'Docker', 'Kubernetes', 'Git', 'REST APIs', 'JWT', 'DSA',
];
const GAP = 36;
const BASE = 1.6; // % of the track per second (one copy = 50%)

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** Slim tech strip. Drifts slowly; scrolling speeds it up and follows the scroll direction. */
export default function TechMarquee() {
  const full = useMotionMode() === 'full';
  const baseX = useMotionValue(0);
  const dir = useRef(1);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!full) return;
    const v = smooth.get();
    if (v < -5) dir.current = -1;
    else if (v > 5) dir.current = 1;
    const boost = Math.min(Math.abs(v) / 600, 4);
    baseX.set(baseX.get() + dir.current * BASE * (1 + boost * 2.2) * (delta / 1000));
  });

  const copy = (k) => (
    <div
      key={k}
      style={{ display: 'flex', alignItems: 'center', gap: GAP, paddingRight: GAP, flexShrink: 0 }}
    >
      {ITEMS.map((t) => (
        <span
          key={t}
          className="font-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: GAP,
            fontSize: 12,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            whiteSpace: 'nowrap',
          }}
        >
          {t}
          <i
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: 4,
              height: 4,
              borderRadius: 1,
              background: 'var(--accent)',
              opacity: 0.7,
              transform: 'rotate(45deg)',
            }}
          />
        </span>
      ))}
    </div>
  );

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE.out }}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        padding: '18px 0',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
        maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
      }}
    >
      <motion.div style={{ x, display: 'flex', width: 'max-content' }}>
        {copy(0)}
        {copy(1)}
      </motion.div>
    </motion.div>
  );
}
