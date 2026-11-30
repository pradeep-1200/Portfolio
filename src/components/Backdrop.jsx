import { motion, useScroll, useTransform } from 'framer-motion';
import { useFocus } from '../context/useFocus';
import { useMotionMode } from '../hooks/useMotionMode';

/**
 * Quiet Dark ambient backdrop: faint dot grid + restrained cool glows with subtle scroll parallax.
 */
export default function Backdrop() {
  const { introDone } = useFocus();
  const full = useMotionMode() === 'full';
  const { scrollYProgress } = useScroll();
  const mintY = useTransform(scrollYProgress, [0, 1], [0, full ? -90 : 0]);
  const indigoY = useTransform(scrollYProgress, [0, 1], [0, full ? 70 : 0]);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: introDone ? 1 : 0 }}
      transition={{ duration: 1.2 }}
      style={{ zIndex: 0, overflow: 'hidden' }}
    >
      {/* Faint 28px dot grid with radial mask */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)',
        }}
      />

      {/* Mint top-left glow */}
      <motion.div
        style={{
          position: 'absolute',
          top: '-18%',
          left: '-10%',
          width: '55vw',
          height: '55vw',
          maxWidth: '720px',
          maxHeight: '720px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(94,234,212,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
          y: mintY,
        }}
      />

      {/* Indigo bottom-right glow */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '50vw',
          height: '50vw',
          maxWidth: '680px',
          maxHeight: '680px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(129,140,248,0.05) 0%, transparent 70%)',
          filter: 'blur(48px)',
          y: indigoY,
        }}
      />
    </motion.div>
  );
}
