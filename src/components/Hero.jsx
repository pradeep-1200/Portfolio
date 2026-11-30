import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolio';
import { TypeWriter } from '../hooks/useAnimations';
import { useClock } from '../hooks/useClock';
import { useFocus } from '../context/useFocus';
import SpotlightCard from './ui/SpotlightCard';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

const NOW_BUILDING = ['diana', 'maram-milk']
  .map((id) => PROJECTS.find((p) => p.id === id))
  .filter(Boolean);

const MOBILE_SOCIALS = [
  { label: 'GitHub', href: PERSONAL_INFO.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: LinkedinIcon },
  { label: 'LeetCode', href: PERSONAL_INFO.leetcode, Icon: LeetcodeIcon },
];

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  hide: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: EASE } },
});

const maskRise = (delay = 0) => ({
  hide: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, delay, ease: EASE } },
});

export default function Hero() {
  const istTime = useClock();
  const { setSelectedProject, introDone } = useFocus();
  const reduced = useReducedMotion();
  const show = introDone ? 'show' : 'hide';

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 0 64px',
      }}
    >
      <div className="content-wrap" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {/* Top meta row */}
        <motion.div
          variants={fadeUp(0.05)}
          initial={reduced ? false : 'hide'}
          animate={show}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '1px solid var(--line)',
              background: 'var(--bg-card)',
              fontSize: '0.72rem',
              letterSpacing: '0.06em',
              color: 'var(--text-secondary)',
            }}
          >
            <span
              className="animate-pulse"
              aria-hidden="true"
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: 'var(--accent)',
                display: 'inline-block',
              }}
            />
            <span>Available for opportunities</span>
          </div>

          <div
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
            }}
          >
            Coimbatore · IST {istTime}
          </div>
        </motion.div>

        {/* Main hero grid: copy left, Now Building bottom-right on desktop */}
        <div
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-10 lg:gap-12 items-end"
        >
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h1
              id="home-heading"
              className="font-space"
              style={{
                fontWeight: 500,
                letterSpacing: '-0.04em',
                lineHeight: 0.96,
                fontSize: 'clamp(3.5rem, 9vw, 7.5rem)',
                color: 'var(--text-primary)',
              }}
            >
              <span
                style={{
                  display: 'block',
                  overflow: 'hidden',
                  paddingBottom: '0.14em',
                  marginBottom: '-0.14em',
                }}
              >
                <motion.span
                  style={{ display: 'block' }}
                  variants={maskRise(0.1)}
                  initial={reduced ? false : 'hide'}
                  animate={show}
                >
                  Pradeep
                </motion.span>
              </span>

              <span
                style={{
                  display: 'block',
                  overflow: 'hidden',
                  paddingBottom: '0.14em',
                  marginBottom: '-0.14em',
                }}
              >
                <motion.span
                  variants={maskRise(0.22)}
                  initial={reduced ? false : 'hide'}
                  animate={show}
                  style={{
                    display: 'block',
                    fontSize: 'clamp(1.65rem, 3.8vw, 3rem)',
                    letterSpacing: '-0.025em',
                    lineHeight: 1.2,
                    marginTop: '0.45rem',
                  }}
                >
                  <span className="serif-em">full-stack</span>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>
                    {' '}
                    &amp; mobile engineer
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Typing roles */}
            <motion.div
              variants={fadeUp(0.38)}
              initial={reduced ? false : 'hide'}
              animate={show}
              className="flex items-center gap-2.5 min-h-[1.75rem]"
              style={{ fontSize: '0.95rem' }}
            >
              <span
                className="font-mono"
                style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}
              >
                ~/
              </span>
              <span
                className="font-mono"
                style={{ color: 'var(--accent)', fontWeight: 500 }}
              >
                {introDone && (
                  <TypeWriter
                    sequences={PERSONAL_INFO.roles}
                    speed={65}
                    deleteSpeed={35}
                    pauseMs={2000}
                  />
                )}
              </span>
            </motion.div>

            {/* Summary */}
            <motion.p
              variants={fadeUp(0.46)}
              initial={reduced ? false : 'hide'}
              animate={show}
              style={{
                maxWidth: '560px',
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                lineHeight: 1.7,
              }}
            >
              {PERSONAL_INFO.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp(0.54)}
              initial={reduced ? false : 'hide'}
              animate={show}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-primary focus-ring"
              >
                <span>View work</span>
                <ArrowDown size={15} />
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                }}
                className="btn-secondary focus-ring"
                style={{ textDecoration: 'none' }}
              >
                Contact
              </a>
            </motion.div>

            {/* Mobile-only social links (desktop has them in the left rail) */}
            <motion.div
              variants={fadeUp(0.6)}
              initial={reduced ? false : 'hide'}
              animate={show}
              className="flex lg:hidden items-center gap-2.5 pt-1"
            >
              {MOBILE_SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="focus-ring"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '9999px',
                    border: '1px solid var(--line)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right column: Now Building card */}
          <motion.div
            variants={{
              hide: { opacity: 0, y: 18, scale: 0.98 },
              show: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.7, delay: 0.6, ease: EASE },
              },
            }}
            initial={reduced ? false : 'hide'}
            animate={show}
            className="w-full"
          >
            <SpotlightCard style={{ padding: '20px' }}>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>NOW BUILDING</span>
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {NOW_BUILDING.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="focus-ring text-left"
                    style={{
                      width: '100%',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--line)',
                      borderRadius: '14px',
                      padding: '12px 14px',
                      cursor: 'pointer',
                      transition: 'border-color 0.2s ease, transform 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <span
                        className="font-space"
                        style={{
                          fontSize: '0.95rem',
                          fontWeight: 500,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {project.title}
                      </span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.65rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        ↗
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)',
                        marginTop: '2px',
                        marginBottom: '10px',
                      }}
                    >
                      {project.subtitle}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="tag"
                          style={{ fontSize: '0.65rem', padding: '2px 8px' }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
