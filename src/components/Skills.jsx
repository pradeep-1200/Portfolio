import { SKILLS } from '../data/portfolio';
import { useFocus } from '../context/useFocus';
import SpotlightCard from './ui/SpotlightCard';
import Reveal from './ui/Reveal';
import SectionHead from './ui/SectionHead';

export default function Skills() {
  const { activeSkill, setActiveSkill } = useFocus();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <Reveal>
          <SectionHead
            id="skills-heading"
            n="02"
            label="Skills"
            title="A full"
            em="stack"
          />

          {/* 2-column masonry of SpotlightCards */}
          <div className="columns-1 md:columns-2 gap-4">
            {SKILLS.map((cat) => (
              <div
                key={cat.category}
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

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => {
                      const isActive = activeSkill === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          tabIndex={0}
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
                        </button>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>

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
