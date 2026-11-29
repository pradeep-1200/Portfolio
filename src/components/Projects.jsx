import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolio';
import { useFocus } from '../context/useFocus';
import SpotlightCard from './ui/SpotlightCard';
import Reveal from './ui/Reveal';
import SectionHead from './ui/SectionHead';
import ProjectDrawer, { CoverArt } from './ProjectDrawer';
import { GithubIcon } from './Icons';

function normalizeToken(value) {
  const s = value.toLowerCase().trim().replace(/\.js$/i, '');
  if (s === 'reactjs') return 'react';
  return s;
}

function projectMatchesSkill(project, skillName) {
  if (!skillName) return false;
  const normalizedSkill = normalizeToken(skillName);
  const techTokens = project.tech.map(normalizeToken);

  if (normalizedSkill === 'html/css') {
    return techTokens.includes('html') || techTokens.includes('css');
  }
  if (normalizedSkill === 'firebase firestore') {
    return techTokens.includes('firebase') || techTokens.includes('firestore');
  }
  return techTokens.includes(normalizedSkill);
}

function ProjectCard({ project, isMatched, isDimmed, onSelect }) {
  const isWide = project.featured;
  const visibleTech = project.tech.slice(0, 4);
  const extraCount = project.tech.length - visibleTech.length;

  return (
    <SpotlightCard
      role="button"
      tabIndex={0}
      aria-label={`Open details for ${project.title}`}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className={`focus-ring overflow-hidden cursor-pointer ${
        isWide ? 'md:col-span-2' : ''
      }`}
      style={{
        display: 'grid',
        gridTemplateColumns: isWide ? undefined : '1fr',
        opacity: isDimmed ? 0.35 : 1,
        borderColor: isMatched ? 'var(--accent)' : undefined,
        transition:
          'opacity 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
      }}
    >
      <div
        className={
          isWide
            ? 'grid grid-cols-1 md:grid-cols-[1.05fr_1fr] h-full'
            : 'flex flex-col h-full'
        }
      >
        <CoverArt
          project={project}
          style={{
            borderBottom: isWide ? undefined : '1px solid var(--line)',
          }}
        />

        <div
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
            flex: 1,
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                marginBottom: '8px',
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                {project.date}
              </span>

              {project.featured && (
                <span
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                  }}
                >
                  Featured
                </span>
              )}
            </div>

            <h3
              className="font-space"
              style={{
                fontSize: '1.25rem',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                lineHeight: 1.2,
              }}
            >
              {project.title}
            </h3>

            <p
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                marginTop: '4px',
              }}
            >
              {project.subtitle}
            </p>

            <p
              className="line-clamp-2"
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
                marginTop: '12px',
              }}
            >
              {project.description}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="flex flex-wrap gap-1.5">
              {visibleTech.map((t) => (
                <span
                  key={t}
                  className="tag"
                  style={{ fontSize: '0.68rem', padding: '3px 9px' }}
                >
                  {t}
                </span>
              ))}
              {extraCount > 0 && (
                <span
                  className="tag"
                  style={{
                    fontSize: '0.68rem',
                    padding: '3px 9px',
                    color: 'var(--text-muted)',
                  }}
                >
                  +{extraCount}
                </span>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '12px',
                borderTop: '1px solid var(--line)',
              }}
            >
              <div className="flex items-center gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono focus-ring inline-flex items-center gap-1.5"
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                    }}
                  >
                    <GithubIcon size={13} />
                    <span>GitHub</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono focus-ring inline-flex items-center gap-1.5"
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                    }}
                  >
                    <span>Live</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>

              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.06em',
                }}
              >
                Details →
              </span>
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const { activeSkill, selectedProject, setSelectedProject } = useFocus();

  const allTags = ['All', ...new Set(PROJECTS.flatMap((p) => p.tags))];
  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(filter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <Reveal>
          <SectionHead
            id="projects-heading"
            n="03"
            label="Work"
            title="Selected"
            em="work"
          />

          {/* Filter chips */}
          <div
            className="flex flex-wrap gap-2"
            style={{ marginBottom: '28px' }}
          >
            {allTags.map((tag) => {
              const isSelected = filter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setFilter(tag)}
                  className="tag focus-ring"
                  style={{
                    cursor: 'pointer',
                    borderColor: isSelected
                      ? 'var(--accent)'
                      : 'var(--line)',
                    color: isSelected
                      ? 'var(--text-primary)'
                      : 'var(--text-secondary)',
                    background: isSelected
                      ? 'var(--accent-soft)'
                      : 'transparent',
                    transition:
                      'border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease',
                  }}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Grid: 2 columns desktop, 1 column mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((project) => {
              const isMatched = activeSkill
                ? projectMatchesSkill(project, activeSkill)
                : false;
              const isDimmed = Boolean(activeSkill) && !isMatched;

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isMatched={isMatched}
                  isDimmed={isDimmed}
                  onSelect={setSelectedProject}
                />
              );
            })}
          </div>

          {/* Quiet GitHub link */}
          <div style={{ marginTop: '32px' }}>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono focus-ring inline-flex items-center gap-1.5"
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--line)',
                paddingBottom: '2px',
              }}
            >
              <span>All repositories on GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
