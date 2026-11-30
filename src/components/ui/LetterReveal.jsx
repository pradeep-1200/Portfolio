import { motion } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE, DUR } from '../../lib/motion';

/** Big-name reveal: every letter rises out of its own mask. Needs a parent with variants hidden/show. */
export default function LetterReveal({ text, delay = 0.1, step = 0.045, className, style }) {
  const mode = useMotionMode();

  if (mode !== 'full') {
    return (
      <motion.span
        className={className}
        style={style}
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.5, delay } },
        }}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <span className={className} style={style} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          aria-hidden="true"
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'top',
            paddingBottom: '0.14em',
            marginBottom: '-0.14em',
          }}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            variants={{
              hidden: { y: '110%' },
              show: {
                y: '0%',
                transition: { duration: DUR.hero, delay: delay + i * step, ease: EASE.out },
              },
            }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
