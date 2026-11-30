import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ChevronDown, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { useMotionMode } from '../../hooks/useMotionMode';
import { EASE } from '../../lib/motion';

export default function ResumeMenu({
  align = 'left',
  variant = 'pill',
  direction = 'down',
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const full = useMotionMode() === 'full';
  const resumes = PERSONAL_INFO.resumes || [];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const isFull = variant === 'full';
  const isUp = direction === 'up';

  return (
    <div
      ref={rootRef}
      className={`relative ${isFull ? 'w-full' : 'inline-block'} ${className}`.trim()}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className={`btn-secondary focus-ring ${isFull ? 'w-full justify-between' : ''}`}
        style={{
          padding: isFull ? '10px 16px' : '10px 18px',
          fontSize: '0.875rem',
        }}
      >
        <span className="inline-flex items-center gap-2">
          <Download size={15} strokeWidth={1.75} />
          <span>Resume</span>
        </span>
        <ChevronDown
          size={14}
          strokeWidth={1.75}
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
            color: 'var(--text-muted)',
          }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Resume options"
            initial={
              full
                ? { opacity: 0, scale: 0.96, y: isUp ? 6 : -6 }
                : { opacity: 0 }
            }
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.25, ease: EASE.out },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.15 },
            }}
            style={{
              position: 'absolute',
              zIndex: 60,
              ...(isUp ? { bottom: 'calc(100% + 8px)' } : { top: 'calc(100% + 8px)' }),
              ...(align === 'right' ? { right: 0 } : { left: 0 }),
              transformOrigin: isUp ? 'bottom' : 'top',
              minWidth: isFull ? '100%' : '280px',
              background: 'var(--bg-card-2)',
              border: '1px solid var(--line-strong)',
              borderRadius: '16px',
              padding: '8px',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
            }}
          >
            {resumes.map((item) => (
              <div
                key={item.id}
                role="menuitem"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '10px 12px',
                  borderRadius: '12px',
                  transition: 'background-color 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      color: 'var(--text-primary)',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      lineHeight: 1.3,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.75rem',
                      lineHeight: 1.4,
                      marginTop: '2px',
                    }}
                  >
                    {item.note}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={item.href}
                    download={item.file}
                    onClick={() => setOpen(false)}
                    className="focus-ring inline-flex items-center gap-1.5"
                    style={{
                      background: 'var(--text-primary)',
                      color: '#07080B',
                      borderRadius: '9999px',
                      padding: '5px 11px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    <Download size={12} strokeWidth={2} />
                    <span>Download</span>
                  </a>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${item.label}`}
                    title={`View ${item.label}`}
                    onClick={() => setOpen(false)}
                    className="focus-ring inline-flex items-center justify-center"
                    style={{
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--line)',
                      borderRadius: '9999px',
                      width: '28px',
                      height: '28px',
                      textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={12} strokeWidth={1.75} className="arrow-ne" />
                  </a>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
