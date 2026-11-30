import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolio';
import { TypeWriter } from '../hooks/useAnimations';
import { useClock } from '../hooks/useClock';
import { useFocus } from '../context/useFocus';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE, DUR } from '../lib/motion';
import SpotlightCard from './ui/SpotlightCard';
import LetterReveal from './ui/LetterReveal';
import DrawLine from './ui/DrawLine';
import Scramble from './ui/Scramble';
import Magnetic from './ui/Magnetic';
import StackGraph from './StackGraph';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

const NOW_BUILDING = ['diana', 'maram-milk']
  .map((id) => PROJECTS.find((p) => p.id === id))
  .filter(Boolean);

const MOBILE_SOCIALS = [
  { label: 'GitHub', href: PERSONAL_INFO.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: LinkedinIcon },
  { label: 'LeetCode', href: PERSONAL_INFO.leetcode, Icon: LeetcodeIcon },
];

export default function Hero() {
  const istTime = useClock();
  const { setSelectedProject, introDone, setGraphHighlight } = useFocus();
  const full = useMotionMode() === 'full';
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, full ? -56 : 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, full ? 0.15 : 1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, full ? -24 : 0]);

  const rise = {
    hidden: { opacity: 0, y: full ? 14 : 0 },
    show: { opacity: 1, y: 0, transition: { duration: DUR.reveal, ease: EASE.out } },
  };

  const card = {
    hidden: { opacity: 0, y: full ? 18 : 0, scale: full ? 0.98 : 1 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, delay: 0.35, ease: EASE.out },
    },
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-labelledby="home-heading"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 0 64px',
      }}
    >
      <StackGraph />

      <motion.div
        className="content-wrap"
        initial="hidden"
        animate={introDone ? 'show' : 'hidden'}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
        }}
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        {/* Top meta row + hairline */}
        <motion.div style={{ y: contentY, opacity: contentOpacity }}>
          <motion.div
            variants={rise}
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

          <DrawLine delay={0.2} duration={1.2} style={{ margin: '18px 0 0', opacity: 0.6 }} />
        </motion.div>

        {/* Main hero grid: copy left, Now Building bottom-right on desktop */}
        <div
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-10 lg:gap-12 items-end"
        >
          {/* Left column */}
          <motion.div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              y: contentY,
              opacity: contentOpacity,
            }}
          >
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
              <LetterReveal text="Pradeep" delay={0.1} style={{ display: 'block' }} />

              <span
                aria-label="full-stack & mobile engineer"
                style={{
                  display: 'block',
                  fontSize: 'clamp(1.65rem, 3.8vw, 3rem)',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.2,
                  marginTop: '0.45rem',
                }}
              >
                <span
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
                    className="serif-em"
                    style={{ display: 'inline-block' }}
                    variants={
                      full
                        ? {
                            hidden: { y: '110%' },
                            show: {
                              y: '0%',
                              transition: { duration: DUR.hero, delay: 0.22, ease: EASE.out },
                            },
                          }
                        : {
                            hidden: { opacity: 0 },
                            show: { opacity: 1, transition: { duration: 0.4, delay: 0.22 } },
                          }
                    }
                  >
                    full-stack
                  </motion.span>
                </span>{' '}
                <span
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
                    style={{
                      display: 'inline-block',
                      color: 'var(--text-secondary)',
                      fontWeight: 400,
                    }}
                    variants={
                      full
                        ? {
                            hidden: { y: '110%' },
                            show: {
                              y: '0%',
                              transition: { duration: DUR.hero, delay: 0.35, ease: EASE.out },
                            },
                          }
                        : {
                            hidden: { opacity: 0 },
                            show: { opacity: 1, transition: { duration: 0.4, delay: 0.35 } },
                          }
                    }
                  >
                    &amp; mobile engineer
                  </motion.span>
                </span>
              </span>
            </h1>

            {/* Typing roles */}
            <motion.div
              variants={rise}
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
              variants={rise}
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
            <motion.div variants={rise} className="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic>
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="btn-primary focus-ring"
                >
                  <span>View work</span>
                  <ArrowDown size={15} />
                </button>
              </Magnetic>

              <Magnetic>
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
              </Magnetic>
            </motion.div>

            {/* Mobile-only social links (desktop has them in the left rail) */}
            <motion.div variants={rise} className="flex lg:hidden items-center gap-2.5 pt-1">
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
          </motion.div>

          {/* Right column: Now Building card */}
          <motion.div
            variants={card}
            style={{ position: 'relative', zIndex: 1, y: cardY }}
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
                <Scramble text="NOW BUILDING" run={introDone} />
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
                    onMouseEnter={() => setGraphHighlight(project.tech)}
                    onMouseLeave={() => setGraphHighlight(null)}
                    onFocus={() => setGraphHighlight(project.tech)}
                    onBlur={() => setGraphHighlight(null)}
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
                        className="font-mono arrow-ne"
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
      </motion.div>
    </section>
  );
}
