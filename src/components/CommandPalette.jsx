import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  CornerDownLeft,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  Compass,
  Sparkles,
  X,
} from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';
import { useFocus } from '../context/useFocus';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE, DUR } from '../lib/motion';

function triggerDownload(href, filename) {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export default function CommandPalette() {
  const {
    paletteOpen,
    setPaletteOpen,
    introDone,
    motionEnabled,
    setMotionEnabled,
  } = useFocus();
  const full = useMotionMode() === 'full';
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const prevFocusRef = useRef(null);

  const items = useMemo(() => {
    const navItems = NAV_LINKS.map((link) => ({
      id: `nav-${link.href}`,
      group: 'Navigate',
      label: `Go to ${link.label}`,
      hint: link.href,
      icon: Compass,
      action: () => {
        const id = link.href.replace('#', '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setPaletteOpen(false);
      },
    }));

    const resumeItems = (PERSONAL_INFO.resumes || []).map((r) => ({
      id: `resume-${r.id}`,
      group: 'Resume',
      label: `Download ${r.label}`,
      hint: r.file,
      icon: Download,
      action: () => {
        triggerDownload(r.href, r.file);
        setPaletteOpen(false);
      },
    }));

    const contactItem = {
      id: 'action-copy-email',
      group: 'Action',
      label: copiedEmail ? 'Copied email ✓' : 'Copy email',
      hint: PERSONAL_INFO.email,
      icon: copiedEmail ? Check : Copy,
      action: async () => {
        try {
          await navigator.clipboard.writeText(PERSONAL_INFO.email);
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            setPaletteOpen(false);
          }, 700);
        } catch {
          setPaletteOpen(false);
        }
      },
    };

    const motionToggleItem = {
      id: 'action-toggle-motion',
      group: 'Preferences',
      label: motionEnabled ? 'Turn animations off' : 'Turn animations on',
      hint: 'motion',
      icon: Sparkles,
      action: () => {
        setMotionEnabled((v) => !v);
        setPaletteOpen(false);
      },
    };

    const socialItems = [
      {
        id: 'social-github',
        group: 'Links',
        label: 'Open GitHub',
        hint: '@pradeep-1200',
        url: PERSONAL_INFO.github,
      },
      {
        id: 'social-linkedin',
        group: 'Links',
        label: 'Open LinkedIn',
        hint: 'pradeep-p-sece',
        url: PERSONAL_INFO.linkedin,
      },
      {
        id: 'social-leetcode',
        group: 'Links',
        label: 'Open LeetCode',
        hint: 'Pradeep_129',
        url: PERSONAL_INFO.leetcode,
      },
    ].map((s) => ({
      ...s,
      icon: ArrowUpRight,
      action: () => {
        window.open(s.url, '_blank', 'noopener,noreferrer');
        setPaletteOpen(false);
      },
    }));

    return [...navItems, ...resumeItems, contactItem, motionToggleItem, ...socialItems];
  }, [copiedEmail, motionEnabled, setMotionEnabled, setPaletteOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Global Ctrl/Cmd + K shortcut
  useEffect(() => {
    const onGlobalKeyDown = (e) => {
      if (!introDone) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [introDone, setPaletteOpen]);

  // Focus trap, body scroll lock, Escape, restore focus
  useEffect(() => {
    if (!paletteOpen) return undefined;

    prevFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      setQuery('');
      setActiveIndex(0);
      inputRef.current?.focus();
    }, 20);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPaletteOpen(false);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
        prevFocusRef.current.focus();
      }
    };
  }, [paletteOpen, setPaletteOpen]);

  const handleInputKeyDown = (e) => {
    if (filtered.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[activeIndex] || filtered[0];
      if (target) target.action();
    }
  };

  return (
    <AnimatePresence>
      {paletteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.micro }}
            onClick={() => setPaletteOpen(false)}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(7, 8, 11, 0.78)',
              backdropFilter: 'blur(6px)',
            }}
          />

          {/* Palette surface */}
          <motion.div
            ref={dialogRef}
            initial={full ? { opacity: 0, y: 8, scale: 0.98 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={full ? { opacity: 0, y: 6, scale: 0.98 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE.out }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '540px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--line-strong)',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.65)',
            }}
          >
            {/* Search bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 18px',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search..."
                aria-label="Search commands"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Close command palette"
                className="focus-ring"
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '9999px',
                  border: '1px solid var(--line)',
                  background: 'transparent',
                  color: 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={13} />
              </button>
            </div>

            {/* Results list */}
            <div
              role="listbox"
              aria-label="Commands"
              style={{
                maxHeight: '360px',
                overflowY: 'auto',
                padding: '8px',
              }}
            >
              {filtered.length === 0 ? (
                <div
                  className="font-mono"
                  style={{
                    padding: '28px 16px',
                    textAlign: 'center',
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                  }}
                >
                  No matching commands
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className="focus-ring"
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        padding: '10px 12px',
                        borderRadius: '12px',
                        border: 'none',
                        background: isActive ? 'var(--bg-card-2)' : 'transparent',
                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={15}
                          style={{
                            color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            fontSize: '0.88rem',
                            fontWeight: isActive ? 500 : 400,
                          }}
                        >
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '11px',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {item.group}
                        </span>
                        {isActive && (
                          <CornerDownLeft size={12} style={{ color: 'var(--accent)' }} />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div
              className="font-mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px',
                borderTop: '1px solid var(--line)',
                fontSize: '11px',
                color: 'var(--text-muted)',
              }}
            >
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
