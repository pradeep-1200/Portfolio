import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE, DUR } from '../../lib/motion';
import WordReveal from './WordReveal';
import DrawLine from './DrawLine';
import Scramble from './Scramble';

export default function SectionHead({
  n,
  label,
  title,
  em,
  id,
  className = '',
  inherit = false,
  rule = true,
}) {
  const full = useMotionMode() === 'full';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const own = inherit
    ? {}
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.6 } };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ marginBottom: '2.5rem' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      {...own}
    >
      {rule ? <DrawLine style={{ marginBottom: 22, opacity: 0.7 }} duration={1.1} /> : null}
      <motion.p
        className="section-subtitle"
        style={{ marginBottom: '0.85rem' }}
        variants={{
          hidden: { opacity: 0, x: full ? -10 : 0 },
          show: { opacity: 1, x: 0, transition: { duration: DUR.reveal, ease: EASE.out } },
        }}
      >
        <Scramble text={`${n} — ${label}`} run={inView} />
      </motion.p>
      <h2 id={id} className="section-title">
        <WordReveal text={title} delay={0.1} />
        {em ? (
          <>
            {' '}
            <motion.span
              className="serif-em"
              style={{ display: 'inline-block' }}
              variants={{
                hidden: { opacity: 0, y: full ? 14 : 0 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: DUR.reveal, delay: 0.35, ease: EASE.out },
                },
              }}
            >
              {em}
            </motion.span>
          </>
        ) : null}
      </h2>
    </motion.div>
  );
}
