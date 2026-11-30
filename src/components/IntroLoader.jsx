import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useFocus } from '../context/useFocus';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE } from '../lib/motion';
import { SKILLS, PROJECTS, CERTIFICATIONS } from '../data/portfolio';

const COUNT_MS = 1700;
const HOLD_MS = 300;
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Boot log: real numbers from my data, each line appears when the counter passes `at`.
const LOG = [
  { at: 12, label: 'mounting skills', value: `${SKILLS.length} groups` },
  { at: 38, label: 'indexing projects', value: `${PROJECTS.length} loaded` },
  { at: 64, label: 'verifying credentials', value: `${CERTIFICATIONS.length} verified` },
  { at: 90, label: 'status', value: 'open to work' },
];

export default function IntroLoader() {
  const { introDone, setIntroDone } = useFocus();
  const full = useMotionMode() === 'full';
  const [phase, setPhase] = useState('run'); // 'run' | 'exit' | 'gone'
  const [progress, setProgress] = useState(0); // 0..100
  const exitStarted = useRef(false);

  const startExit = useCallback(() => {
    if (exitStarted.current) return;
    exitStarted.current = true;
    setProgress(100);
    setPhase('exit');
  }, []);

  // Counter + scroll lock
  useEffect(() => {
    if (introDone) return undefined;
    window.scrollTo(0, 0);
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    let raf = 0;
    let hold = 0;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min((now - t0) / COUNT_MS, 1);
      setProgress(Math.round(easeInOutCubic(t) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else hold = window.setTimeout(startExit, HOLD_MS);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hold);
      root.style.overflow = prevOverflow;
    };
  }, [introDone, startExit]);

  // Exit sequence
  useEffect(() => {
    if (phase !== 'exit') return undefined;
    const reveal = window.setTimeout(() => setIntroDone(true), full ? 300 : 100);
    const remove = window.setTimeout(() => setPhase('gone'), full ? 1200 : 600);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(remove);
    };
  }, [phase, full, setIntroDone]);

  // Skip with keyboard
  useEffect(() => {
    if (phase !== 'run') return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, startExit]);

  if (phase === 'gone') return null;

  const exiting = phase === 'exit';
  const half = { position: 'absolute', left: 0, right: 0, height: '50.5%', background: '#07080B' };
  const curtain = { duration: 0.8, ease: EASE.curtain, delay: exiting ? 0.3 : 0 };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      onClick={startExit}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        cursor: 'pointer',
        pointerEvents: exiting ? 'none' : 'auto',
      }}
    >
      {full ? (
        <>
          <motion.div
            style={{ ...half, top: 0 }}
            animate={{ y: exiting ? '-100%' : '0%' }}
            transition={curtain}
          />
          <motion.div
            style={{ ...half, bottom: 0 }}
            animate={{ y: exiting ? '100%' : '0%' }}
            transition={curtain}
          />
          {/* Accent seam: flashes along the split line right before the curtain opens */}
          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              height: 1,
              background: 'var(--accent)',
              boxShadow: '0 0 18px rgba(94,234,212,0.55)',
              transformOrigin: 'center',
            }}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={exiting ? { scaleX: [0, 1, 1], opacity: [1, 1, 0] } : { scaleX: 0, opacity: 1 }}
            transition={{ duration: 0.75, times: [0, 0.45, 1], ease: 'easeOut' }}
          />
        </>
      ) : (
        <motion.div
          style={{ position: 'absolute', inset: 0, background: '#07080B' }}
          animate={{ opacity: exiting ? 0 : 1 }}
          transition={{ duration: 0.45 }}
        />
      )}

      <motion.div
        animate={{ opacity: exiting ? 0 : 1, scale: full && exiting ? 0.97 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true">
          <motion.rect
            x="1.5"
            y="1.5"
            width="85"
            height="85"
            rx="22"
            fill="none"
            strokeWidth="1.5"
            style={{ stroke: 'var(--accent)' }}
            initial={full ? { pathLength: 0 } : { opacity: 0 }}
            animate={full ? { pathLength: 1 } : { opacity: 1 }}
            transition={{ duration: full ? 0.9 : 0.4, ease: 'easeInOut' }}
          />
          <motion.text
            x="44"
            y="54"
            textAnchor="middle"
            fontSize="28"
            fontWeight="600"
            style={{ fill: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: full ? 0.4 : 0.1, duration: 0.4 }}
          >
            PP
          </motion.text>
        </svg>

        {/* Boot log */}
        <div
          className="font-mono"
          style={{
            width: 300,
            fontSize: 12,
            letterSpacing: '0.04em',
            color: 'var(--text-muted)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            height: 4 * 20 + 3 * 8,
          }}
        >
          {LOG.map((row) => {
            const shown = progress >= row.at;
            return (
              <motion.div
                key={row.label}
                initial={false}
                animate={shown ? { opacity: 1, x: 0 } : { opacity: 0, x: full ? -8 : 0 }}
                transition={{ duration: 0.35, ease: EASE.out }}
                style={{ display: 'flex', alignItems: 'baseline', gap: 8, height: 20 }}
              >
                <span style={{ color: 'var(--accent)' }}>›</span>
                <span>{row.label}</span>
                <span
                  aria-hidden="true"
                  style={{ flex: 1, borderBottom: '1px dotted var(--line-strong)', transform: 'translateY(-3px)' }}
                />
                <span style={{ color: 'var(--text-primary)' }}>{row.value}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Progress + counter */}
        <div style={{ width: 300 }}>
          <div style={{ height: 1, background: 'var(--line)', position: 'relative', overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'var(--accent)',
                transformOrigin: 'left',
                transform: `scaleX(${progress / 100})`,
              }}
            />
          </div>
          <div
            className="font-mono"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 12,
              fontSize: 11,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span>portfolio.sys</span>
            <span>{String(progress).padStart(3, '0')}%</span>
          </div>
        </div>
      </motion.div>

      <motion.span
        className="font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ delay: exiting ? 0 : 0.7, duration: 0.3 }}
        style={{
          position: 'absolute',
          right: 24,
          bottom: 20,
          fontSize: 11,
          letterSpacing: '0.1em',
          color: 'var(--text-muted)',
        }}
      >
        Skip ↵
      </motion.span>
    </div>
  );
}
