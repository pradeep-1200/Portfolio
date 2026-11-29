import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import SpotlightCard from './ui/SpotlightCard';
import Reveal from './ui/Reveal';
import SectionHead from './ui/SectionHead';

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <Reveal>
          <SectionHead
            id="experience-heading"
            n="04"
            label="Experience"
            title="Where I've"
            em="built"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {EXPERIENCE.map((exp) => (
              <div
                key={`${exp.company}-${exp.role}`}
                className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 items-start"
              >
                {/* Left sticky column: mono period + duration */}
                <div className="md:sticky md:top-24 md:pt-2">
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
                </div>

                {/* Right column: SpotlightCard */}
                <SpotlightCard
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
                        className="font-mono focus-ring inline-flex items-center gap-1"
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-secondary)',
                          textDecoration: 'none',
                          borderBottom: '1px solid var(--line)',
                          paddingBottom: '2px',
                        }}
                      >
                        <span>View certificate</span>
                        <ArrowUpRight size={13} />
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
                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                      }}
                    >
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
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
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
