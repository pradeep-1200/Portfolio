import { motion } from 'framer-motion';
import { SKILLS } from '../data/portfolio';
import { useFocus } from '../context/useFocus';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE } from '../lib/motion';
import SpotlightCard from './ui/SpotlightCard';
import Reveal from './ui/Reveal';
import SectionHead from './ui/SectionHead';
import { Stagger, Item } from './ui/Stagger';

export default function Skills() {
  const { activeSkill, setActiveSkill } = useFocus();
  const full = useMotionMode() === 'full';

  const chipListVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.03, delayChildren: 0.2 } },
  };

  const chipVariants = {
    hidden: { opacity: 0, y: full ? 8 : 0 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: EASE.out },
    },
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <SectionHead
          id="skills-heading"
          n="02"
          label="Skills"
          title="A full"
          em="stack"
        />

        {/* 2-column masonry of SpotlightCards */}
        <Stagger className="columns-1 md:columns-2 gap-4">
          {SKILLS.map((cat) => (
            <Item
              key={cat.category}
              y={0}
              scale={1}
              style={{ breakInside: 'avoid', marginBottom: '16px' }}
            >
              <SpotlightCard style={{ padding: '24px 28px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '18px',
                  }}
                >
                  <h3
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      fontWeight: 500,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {cat.category}
                  </h3>
                  <span aria-hidden="true" style={{ fontSize: '1rem' }}>
                    {cat.icon}
                  </span>
                </div>

                <motion.div
                  variants={chipListVariants}
                  className="flex flex-wrap gap-2"
                >
                  {cat.skills.map((skill) => {
                    const isActive = activeSkill === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        tabIndex={0}
                        variants={chipVariants}
                        onMouseEnter={() => setActiveSkill(skill.name)}
                        onMouseLeave={() => setActiveSkill(null)}
                        onFocus={() => setActiveSkill(skill.name)}
                        onBlur={() => setActiveSkill(null)}
                        className="tag focus-ring"
                        style={{
                          cursor: 'pointer',
                          borderColor: isActive
                            ? 'var(--accent)'
                            : 'var(--line)',
                          color: isActive
                            ? 'var(--text-primary)'
                            : 'var(--text-secondary)',
                          background: isActive
                            ? 'var(--accent-soft)'
                            : 'transparent',
                          transition:
                            'border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease',
                        }}
                      >
                        {skill.name}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </SpotlightCard>
            </Item>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p
            className="font-mono"
            style={{
              marginTop: '16px',
              fontSize: '11px',
              letterSpacing: '0.08em',
              color: 'var(--text-muted)',
            }}
          >
            Hover a skill to see where I used it
          </p>
        </Reveal>
      </div>
    </section>
  );
}
