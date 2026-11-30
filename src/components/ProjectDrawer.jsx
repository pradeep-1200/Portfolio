import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ExternalLink } from 'lucide-react';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE, DUR } from '../lib/motion';
import { GithubIcon } from './Icons';

function getProjectInitials(title) {
  const words = title.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  const capitals = title.match(/[A-Z]/g);
  if (capitals && capitals.length >= 2 && title !== title.toUpperCase()) {
    return (capitals[0] + capitals[1]).toUpperCase();
  }
  return title.slice(0, 2).toUpperCase();
}

export function CoverArt({ project, className = '', style }) {
  const full = useMotionMode() === 'full';
  const initials = getProjectInitials(project.title);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 9',
        overflow: 'hidden',
        background: `linear-gradient(135deg, #0F1217 0%, ${project.color}22 100%)`,
        ...style,
      }}
    >
      {/* Faint grid */}
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0, opacity: 0.35 }}
      >
        <defs>
          <pattern
            id={`grid-${project.id}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
      </svg>

      {/* Two soft circles in project.color at 20% opacity */}
      <div
        aria-hidden="true"
        className="cover-blob cover-blob-a"
        style={{
          position: 'absolute',
          top: '-22%',
          right: '-10%',
          width: '56%',
          aspectRatio: '1 / 1',
          borderRadius: '50%',
          background: project.color,
          opacity: 0.2,
          filter: 'blur(36px)',
        }}
      />
      <div
        aria-hidden="true"
        className="cover-blob cover-blob-b"
        style={{
          position: 'absolute',
          bottom: '-28%',
          left: '-12%',
          width: '48%',
          aspectRatio: '1 / 1',
          borderRadius: '50%',
          background: project.color,
          opacity: 0.2,
          filter: 'blur(32px)',
        }}
      />

      {/* Centered initials */}
      <div
        aria-hidden="true"
        className="font-space select-none"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '64px',
          fontWeight: 500,
          letterSpacing: '-0.04em',
          color: 'var(--text-primary)',
          opacity: 0.9,
        }}
      >
        <motion.span
          initial={full ? { opacity: 0, scale: 0.9 } : { opacity: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE.out }}
        >
          <span className="cover-initials">{initials}</span>
        </motion.span>
      </div>

      {/* Tech count chip bottom-right */}
      <span
        className="font-mono"
        style={{
          position: 'absolute',
          bottom: '12px',
          right: '12px',
          fontSize: '11px',
          letterSpacing: '0.08em',
          color: 'var(--text-secondary)',
          background: 'rgba(7, 8, 11, 0.72)',
          border: '1px solid var(--line)',
          borderRadius: '9999px',
          padding: '3px 10px',
        }}
      >
        {project.tech.length} tech
      </span>
    </div>
  );
}

export default function ProjectDrawer({ project, onClose }) {
  const full = useMotionMode() === 'full';
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusedRef = useRef(null);

  const detailItem = {
    hidden: { opacity: 0, y: full ? 12 : 0 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: DUR.ui, ease: EASE.out },
    },
  };

  useEffect(() => {
    if (!project) return undefined;

    prevFocusedRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button on open
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (prevFocusedRef.current && typeof prevFocusedRef.current.focus === 'function') {
        prevFocusedRef.current.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(7, 8, 11, 0.78)',
              backdropFilter: 'blur(6px)',
            }}
          />

          {/* Drawer panel */}
          <motion.div
            ref={drawerRef}
            initial={full ? { x: '100%' } : { opacity: 0 }}
            animate={full ? { x: 0 } : { opacity: 1 }}
            exit={full ? { x: '100%' } : { opacity: 0 }}
            transition={{ duration: full ? 0.45 : DUR.micro, ease: EASE.out }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '560px',
              height: '100%',
              background: 'var(--bg-secondary)',
              borderLeft: '1px solid var(--line)',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Top bar */}
            <div
              style={{
                position: 'sticky',
                top: 0,
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 24px',
                background: 'rgba(11, 13, 17, 0.9)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                {project.date}
              </span>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="focus-ring"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: '1px solid var(--line-strong)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                <X size={14} />
                <span>Close</span>
              </button>
            </div>

            {/* Cover */}
            <CoverArt
              project={project}
              style={{ borderBottom: '1px solid var(--line)', flexShrink: 0 }}
            />

            {/* Details */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.05,
                    delayChildren: full ? 0.2 : 0,
                  },
                },
              }}
              style={{
                padding: '28px 24px 40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              <motion.div variants={detailItem}>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {project.subtitle}
                  </span>
                </div>

                <h3
                  id="drawer-project-title"
                  className="font-space"
                  style={{
                    fontSize: '1.85rem',
                    fontWeight: 500,
                    letterSpacing: '-0.03em',
                    color: 'var(--text-primary)',
                    lineHeight: 1.15,
                  }}
                >
                  {project.title}
                </h3>
              </motion.div>

              <motion.p
                variants={detailItem}
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.96rem',
                  lineHeight: 1.75,
                }}
              >
                {project.longDescription || project.description}
              </motion.p>

              {/* Features */}
              {project.features && project.features.length > 0 && (
                <motion.div variants={detailItem}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      marginBottom: '12px',
                    }}
                  >
                    Highlights
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: '10px',
                          fontSize: '0.9rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span style={{ color: 'var(--accent)' }}>—</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* All tech chips */}
              <motion.div variants={detailItem}>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginBottom: '12px',
                  }}
                >
                  Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Action buttons: only render when link is not null */}
              {(project.github || project.live) && (
                <motion.div
                  variants={detailItem}
                  className="flex flex-wrap gap-3 pt-2"
                  style={{ borderTop: '1px solid var(--line)', paddingTop: '20px' }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary focus-ring"
                      style={{ textDecoration: 'none' }}
                    >
                      <GithubIcon size={15} />
                      <span>GitHub</span>
                      <ArrowUpRight size={14} className="arrow-ne" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary focus-ring"
                      style={{ textDecoration: 'none' }}
                    >
                      <ExternalLink size={14} />
                      <span>Live</span>
                      <ArrowUpRight size={14} className="arrow-ne" />
                    </a>
                  )}
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
