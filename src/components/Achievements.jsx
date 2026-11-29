import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS, CODING_PROFILES, CERTIFICATIONS } from '../data/portfolio';
import SpotlightCard from './ui/SpotlightCard';
import Reveal from './ui/Reveal';
import SectionHead from './ui/SectionHead';

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <Reveal>
          {/* Achievements */}
          <SectionHead
            id="achievements-heading"
            n="05"
            label="Achievements"
            title="Milestones &"
            em="recognition"
          />

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            style={{ marginBottom: '64px' }}
          >
            {ACHIEVEMENTS.map((ach) => (
              <SpotlightCard
                key={ach.title}
                style={{
                  padding: '24px',
                  borderColor: ach.highlight ? 'var(--accent)' : undefined,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                    background: 'var(--bg-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.15rem',
                    flexShrink: 0,
                  }}
                >
                  {ach.icon}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <h3
                      className="font-space"
                      style={{
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {ach.title}
                    </h3>
                    <span
                      className="font-mono shrink-0"
                      style={{
                        fontSize: '11px',
                        letterSpacing: '0.08em',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {ach.year}
                    </span>
                  </div>

                  <p
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.06em',
                      color: 'var(--text-muted)',
                      marginTop: '3px',
                    }}
                  >
                    {ach.subtitle}
                  </p>

                  <p
                    style={{
                      fontSize: '0.88rem',
                      lineHeight: 1.6,
                      color: 'var(--text-secondary)',
                      marginTop: '10px',
                    }}
                  >
                    {ach.description}
                  </p>

                  {ach.url && (
                    <a
                      href={ach.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono focus-ring inline-flex items-center gap-1"
                      style={{
                        marginTop: '12px',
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
              </SpotlightCard>
            ))}
          </div>

          {/* Coding & Networking Profiles */}
          <SectionHead
            n="05.1"
            label="Profiles"
            title="Coding &"
            em="networking"
          />

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            style={{ marginBottom: '64px' }}
          >
            {CODING_PROFILES.map((profile) => (
              <SpotlightCard
                key={profile.platform}
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: profile.color,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      className="font-space"
                      style={{
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {profile.platform}
                    </span>
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${profile.platform} profile`}
                    className="focus-ring"
                    style={{
                      color: 'var(--text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '28px',
                      height: '28px',
                      borderRadius: '9999px',
                      border: '1px solid var(--line)',
                      textDecoration: 'none',
                      flexShrink: 0,
                    }}
                  >
                    <ArrowUpRight size={13} />
                  </a>
                </div>

                {profile.stats ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '6px',
                    }}
                  >
                    {profile.stats.map((stat) => (
                      <div
                        key={stat.label}
                        style={{
                          padding: '8px 4px',
                          borderRadius: '10px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--line)',
                          textAlign: 'center',
                        }}
                      >
                        <div
                          className="font-space"
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                          }}
                        >
                          {stat.value}
                        </div>
                        <div
                          className="font-mono"
                          style={{
                            fontSize: '9.5px',
                            color: 'var(--text-muted)',
                            marginTop: '2px',
                          }}
                        >
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : profile.subtitle ? (
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--line)',
                      textAlign: 'center',
                      fontSize: '0.82rem',
                      color: 'var(--text-primary)',
                      fontWeight: 500,
                    }}
                  >
                    {profile.subtitle}
                  </div>
                ) : null}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--line)',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '11px', color: 'var(--text-muted)' }}
                  >
                    @{profile.username}
                  </span>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono focus-ring inline-flex items-center gap-1"
                    style={{
                      fontSize: '11px',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                    }}
                  >
                    <span>Open</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Certifications */}
          <SectionHead
            n="05.2"
            label="Certifications"
            title="Verified"
            em="credentials"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CERTIFICATIONS.map((cert) => (
              <SpotlightCard
                key={cert.title}
                as="a"
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="focus-ring"
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  textDecoration: 'none',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {cert.issuer}
                  </div>
                  <div
                    className="font-space"
                    style={{
                      fontSize: '0.94rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      marginTop: '2px',
                    }}
                  >
                    {cert.title}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {cert.year}
                  </span>
                  <ArrowUpRight size={14} style={{ color: 'var(--text-secondary)' }} />
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
