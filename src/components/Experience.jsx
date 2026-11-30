import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE } from '../lib/motion';
import SpotlightCard from './ui/SpotlightCard';
import SectionHead from './ui/SectionHead';
import { Stagger, Item, useItemVariants } from './ui/Stagger';
import { TimelineRail, TimelineDot } from './ui/Timeline';

export default function Experience() {
  const rowsRef = useRef(null);
  const full = useMotionMode() === 'full';
  const cardVariants = useItemVariants({ x: 18, y: 0 });

  const subItemVariants = {
    hidden: { opacity: 0, y: full ? 8 : 0 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: EASE.out },
    },
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <SectionHead
          id="experience-heading"
          n="04"
          label="Experience"
          title="Where I've"
          em="built"
        />

        <div
          ref={rowsRef}
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <TimelineRail containerRef={rowsRef} />

          {EXPERIENCE.map((exp) => (
            <Stagger
              key={`${exp.company}-${exp.role}`}
              step={0.12}
              className="relative grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 items-start"
            >
              <TimelineDot />

              {/* Left sticky column: mono period + duration */}
              <Item x={-14} y={0} className="md:sticky md:top-24 md:pt-2">
                <div
                  className="font-mono"
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.06em',
                    color: 'var(--text-primary)',
                  }}
                >
                  {exp.period}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginTop: '4px',
                  }}
                >
                  {exp.duration}
                </div>
              </Item>

              {/* Right column: SpotlightCard */}
              <SpotlightCard
                as={motion.div}
                variants={cardVariants}
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3
                      className="font-space"
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {exp.role}
                    </h3>
                    <p
                      className="font-mono"
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--accent)',
                        marginTop: '3px',
                      }}
                    >
                      {exp.company}
                    </p>
                  </div>

                  {exp.certificateUrl && (
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono focus-ring link-draw inline-flex items-center gap-1"
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        paddingBottom: '2px',
                      }}
                    >
                      <span>View certificate</span>
                      <ArrowUpRight size={13} className="arrow-ne" />
                    </a>
                  )}
                </div>

                <p
                  style={{
                    fontSize: '0.94rem',
                    lineHeight: 1.7,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {exp.description}
                </p>

                {exp.highlights && exp.highlights.length > 0 && (
                  <motion.ul
                    variants={{
                      hidden: {},
                      show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
                    }}
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    {exp.highlights.map((h) => (
                      <motion.li
                        key={h}
                        variants={subItemVariants}
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: '10px',
                          fontSize: '0.88rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.55,
                        }}
                      >
                        <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                          —
                        </span>
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}

                <motion.div
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.03, delayChildren: 0.35 } },
                  }}
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {exp.tech.map((t) => (
                    <motion.span key={t} variants={subItemVariants} className="tag">
                      {t}
                    </motion.span>
                  ))}
                </motion.div>
              </SpotlightCard>
            </Stagger>
          ))}
        </div>
      </div>
    </section>
  );
}
