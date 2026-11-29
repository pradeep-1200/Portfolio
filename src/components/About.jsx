import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { PERSONAL_INFO, STATS, EDUCATION } from '../data/portfolio';
import { AnimatedCount } from '../hooks/useAnimations';
import { useClock } from '../hooks/useClock';
import SpotlightCard from './ui/SpotlightCard';
import Reveal from './ui/Reveal';
import SectionHead from './ui/SectionHead';

const STACK_PILLS = [
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Flutter',
  'Firebase',
  'Python',
  'Docker',
];

const PRINCIPLES = [
  {
    title: 'Ship end-to-end',
    note: 'From database schema and APIs to responsive web and mobile UI.',
  },
  {
    title: 'Real-time by default',
    note: 'Responsive state sync with Socket.IO, Firebase, and clean data flows.',
  },
  {
    title: 'Security-minded',
    note: 'Authenticated routes, RBAC, local encryption, and static analysis.',
  },
];

function StatCell({ stat }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <SpotlightCard
      style={{
        padding: '24px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px',
      }}
    >
      <div
        ref={ref}
        className="font-space"
        style={{
          fontSize: '48px',
          fontWeight: 500,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          color: 'var(--text-primary)',
        }}
      >
        {inView ? (
          <AnimatedCount end={stat.value} duration={2200} suffix="" separator="," />
        ) : (
          '0'
        )}
        {stat.suffix && (
          <span style={{ color: 'var(--accent)' }}>{stat.suffix}</span>
        )}
      </div>
      <div
        className="font-mono"
        style={{
          fontSize: '11px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}
      >
        {stat.label}
      </div>
    </SpotlightCard>
  );
}

export default function About() {
  const istTime = useClock();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Bio: 7 cols x 2 rows */}
            <SpotlightCard
              className="md:col-span-7 md:row-span-2"
              style={{
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
              }}
            >
              <div>
                <SectionHead
                  id="about-heading"
                  n="01"
                  label="About"
                  title="Engineer by craft,"
                  em="builder"
                />
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1rem',
                    lineHeight: 1.75,
                  }}
                >
                  {PERSONAL_INFO.about}
                </p>
              </div>
            </SpotlightCard>

            {/* Location + clock: 5 cols */}
            <SpotlightCard
              className="md:col-span-5"
              style={{
                padding: '24px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginBottom: '6px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <MapPin size={12} style={{ color: 'var(--accent)' }} />
                  <span>Based in</span>
                </div>
                <div
                  className="font-space"
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                  }}
                >
                  Coimbatore, Tamil Nadu
                </div>
              </div>

              <div className="text-right shrink-0">
                <div
                  className="font-mono"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                >
                  {istTime}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.12em',
                    color: 'var(--text-muted)',
                    marginTop: '4px',
                  }}
                >
                  IST
                </div>
              </div>
            </SpotlightCard>

            {/* Education: 5 cols */}
            <SpotlightCard
              className="md:col-span-5"
              style={{
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Education
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {EDUCATION.map((edu) => (
                  <div
                    key={`${edu.institution}-${edu.degree}`}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        marginTop: '7px',
                        flexShrink: 0,
                        background:
                          edu.type === 'college'
                            ? 'var(--accent)'
                            : 'var(--line-strong)',
                      }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          lineHeight: 1.35,
                        }}
                      >
                        {edu.institution}
                      </div>
                      <div
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--text-secondary)',
                          marginTop: '2px',
                        }}
                      >
                        {edu.degree}
                      </div>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '11px',
                          letterSpacing: '0.06em',
                          color: 'var(--text-muted)',
                          marginTop: '4px',
                        }}
                      >
                        {edu.period} · {edu.score}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Stat x4: 3 cols each on desktop */}
            {STATS.map((stat) => (
              <div key={stat.label} className="md:col-span-6 lg:col-span-3">
                <StatCell stat={stat} />
              </div>
            ))}

            {/* Stack: 6 cols */}
            <SpotlightCard
              className="md:col-span-6"
              style={{
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Core Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {STACK_PILLS.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            {/* Principles: 6 cols */}
            <SpotlightCard
              className="md:col-span-6"
              style={{
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Principles
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                {PRINCIPLES.map((p) => (
                  <li
                    key={p.title}
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '10px',
                      fontSize: '0.88rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: 'var(--accent)', flexShrink: 0 }}>—</span>
                    <span>
                      <strong
                        style={{
                          color: 'var(--text-primary)',
                          fontWeight: 500,
                        }}
                      >
                        {p.title}
                      </strong>{' '}
                      <span style={{ color: 'var(--text-secondary)' }}>
                        · {p.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
