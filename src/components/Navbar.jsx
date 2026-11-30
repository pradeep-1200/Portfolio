import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useFocus } from '../context/useFocus';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE, DUR } from '../lib/motion';
import ResumeMenu from './ui/ResumeMenu';
import Scramble from './ui/Scramble';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

const INDEX_LINKS = NAV_LINKS.filter((l) => l.href !== '#home');

const SOCIAL_LINKS = [
  { label: 'GitHub', href: PERSONAL_INFO.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: LinkedinIcon },
  { label: 'LeetCode', href: PERSONAL_INFO.leetcode, Icon: LeetcodeIcon },
];

export default function Navbar() {
  const active = useScrollSpy(120);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const { setPaletteOpen, introDone } = useFocus();
  const full = useMotionMode() === 'full';

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Sticky Left Index Rail (>= 1024px) */}
      <motion.aside
        aria-label="Primary navigation"
        initial={{ opacity: 0, x: full ? -16 : 0 }}
        animate={introDone ? { opacity: 1, x: 0 } : { opacity: 0, x: full ? -16 : 0 }}
        transition={{ duration: DUR.reveal, ease: EASE.out }}
        className="hidden lg:flex flex-col justify-between sticky top-0 h-screen"
        style={{
          padding: '32px 24px',
          borderRight: '1px solid var(--line)',
          background: 'rgba(7, 8, 11, 0.72)',
          backdropFilter: 'blur(12px)',
          zIndex: 30,
        }}
      >
        {/* Top: Monogram + Identity */}
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="focus-ring flex items-center gap-3 group"
            style={{ textDecoration: 'none', borderRadius: '12px' }}
          >
            <div
              className="font-space flex items-center justify-center shrink-0"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                border: '1px solid var(--line-strong)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '-0.02em',
              }}
            >
              PP
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                className="font-space"
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  lineHeight: 1.25,
                }}
              >
                {PERSONAL_INFO.name}
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.06em',
                  marginTop: '2px',
                }}
              >
                <Scramble text="Full Stack · Flutter" run={introDone} />
              </div>
            </div>
          </a>
        </div>

        {/* Middle: Numbered Vertical Index + Scroll Progress Line */}
        <nav aria-label="Section index" style={{ position: 'relative', paddingLeft: '14px' }}>
          {/* 1px vertical scroll-progress track */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: '6px',
              bottom: '6px',
              width: '1px',
              background: 'var(--line)',
            }}
          >
            <motion.div
              style={{
                width: '100%',
                height: '100%',
                background: 'var(--accent)',
                scaleY: scrollYProgress,
                transformOrigin: 'top',
              }}
            />
          </div>

          <motion.ul
            initial="hidden"
            animate={introDone ? 'show' : 'hidden'}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.05, delayChildren: 0.35 } },
            }}
            style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}
          >
            {INDEX_LINKS.map((link, idx) => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <motion.li
                  key={link.href}
                  style={{ position: 'relative' }}
                  variants={{
                    hidden: { opacity: 0, x: full ? -10 : 0 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE.out } },
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="railActiveMarker"
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '-14.5px',
                        top: '50%',
                        marginTop: '-8px',
                        width: '2px',
                        height: '16px',
                        background: 'var(--accent)',
                        borderRadius: '1px',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}

                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`focus-ring rail-link${isActive ? ' is-active' : ''}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '8px 10px',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 500 : 400,
                      transition: 'color 0.2s ease',
                    }}
                  >
                    <span
                      className="font-mono rail-num"
                      style={{
                        fontSize: '0.7rem',
                        color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {num}
                    </span>
                    <span className="rail-label">{link.label}</span>
                  </a>
                </motion.li>
              );
            })}
          </motion.ul>
        </nav>

        {/* Bottom: Status + Command Palette hint + Resume Menu + Socials */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 11px',
                borderRadius: '9999px',
                border: '1px solid var(--line)',
                background: 'var(--bg-card)',
                fontSize: '0.7rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  flexShrink: 0,
                }}
              />
              <span>Available</span>
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="font-mono focus-ring"
              style={{
                padding: '5px 10px',
                borderRadius: '9999px',
                border: '1px solid var(--line)',
                background: 'var(--bg-card)',
                color: 'var(--text-muted)',
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              ⌘K
            </button>
          </div>

          <ResumeMenu variant="full" align="left" direction="up" />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '2px' }}>
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="focus-ring"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '9999px',
                  border: '1px solid var(--line)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s ease, color 0.2s ease',
                }}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </motion.aside>

      {/* Mobile Slim Top Bar (< 1024px) */}
      <motion.header
        initial={{ opacity: 0, y: full ? -12 : 0 }}
        animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: full ? -12 : 0 }}
        transition={{ duration: DUR.reveal, ease: EASE.out }}
        className="lg:hidden sticky top-0 z-40"
        style={{
          background: 'rgba(7, 8, 11, 0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 20px',
          }}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="focus-ring flex items-center gap-2.5"
            style={{ textDecoration: 'none', borderRadius: '10px' }}
          >
            <span
              className="font-space flex items-center justify-center"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                border: '1px solid var(--line-strong)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              PP
            </span>
            <span
              className="font-space"
              style={{
                fontSize: '0.9rem',
                fontWeight: 500,
                color: 'var(--text-primary)',
              }}
            >
              {PERSONAL_INFO.name}
            </span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="font-mono focus-ring"
              style={{
                padding: '7px 11px',
                borderRadius: '9999px',
                border: '1px solid var(--line)',
                background: 'var(--bg-card)',
                color: 'var(--text-secondary)',
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="focus-ring"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '9999px',
                border: '1px solid var(--line-strong)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              <Menu size={15} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.micro }}
            className="lg:hidden fixed inset-0 z-50 flex flex-col justify-between"
            style={{
              background: '#07080B',
              padding: '20px 24px 32px',
              overflowY: 'auto',
            }}
          >
            {/* Sheet header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                className="font-space flex items-center justify-center"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  border: '1px solid var(--line-strong)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                PP
              </span>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="focus-ring"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  border: '1px solid var(--line-strong)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                <X size={15} />
                <span>Close</span>
              </button>
            </div>

            {/* Large numbered links */}
            <nav aria-label="Mobile sections" style={{ margin: '24px 0' }}>
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
                }}
                style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                {INDEX_LINKS.map((link, idx) => {
                  const id = link.href.replace('#', '');
                  const isActive = active === id;
                  const num = String(idx + 1).padStart(2, '0');

                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, y: full ? 18 : 0 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE.out } },
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(link.href)}
                        className="focus-ring font-space"
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: '14px',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '6px 0',
                          fontSize: 'clamp(2rem, 8vw, 3rem)',
                          fontWeight: 500,
                          letterSpacing: '-0.03em',
                          lineHeight: 1.15,
                          color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                          textAlign: 'left',
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.78rem',
                            color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                            letterSpacing: '0.1em',
                          }}
                        >
                          {num}
                        </span>
                        <span>{link.label}</span>
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            {/* Bottom: Resume menu + Socials */}
            <motion.div
              initial={{ opacity: 0, y: full ? 10 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: full ? 0.52 : 0.1, ease: EASE.out }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <ResumeMenu variant="full" align="left" direction="up" />

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="focus-ring"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '9999px',
                      border: '1px solid var(--line-strong)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
