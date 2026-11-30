import { motion } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE, DUR } from '../../lib/motion';

/** Each word rises out of its own mask. Needs a parent with variants hidden/show. */
export default function WordReveal({ text, delay = 0, step = 0.05, className, style }) {
  const mode = useMotionMode();

  if (mode !== 'full') {
    return (
      <motion.span
        className={className}
        style={style}
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.4, delay } },
        }}
      >
        {text}
      </motion.span>
    );
  }

  const words = text.split(' ');
  return (
    <span className={className} style={style} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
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
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
