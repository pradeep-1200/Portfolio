import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useFocus } from '../context/useFocus';

const STATUS = ['initialising', 'loading projects', 'ready'];
const CURTAIN_EASE = [0.76, 0, 0.24, 1];

export default function IntroLoader() {
  const { introDone, setIntroDone } = useFocus();
  const [phase, setPhase] = useState('run'); // 'run' | 'exit' | 'gone'
  const [step, setStep] = useState(0);

  const startExit = useCallback(() => {
    setPhase((p) => (p === 'run' ? 'exit' : p));
  }, []);

  // Timeline while running (also locks scroll)
  useEffect(() => {
    if (introDone) return undefined;
    window.scrollTo(0, 0);
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const timers = [
      setTimeout(() => setStep(1), 550),
      setTimeout(() => setStep(2), 1100),
      setTimeout(startExit, 1750),
    ];
    return () => {
      timers.forEach(clearTimeout);
      root.style.overflow = prevOverflow;
    };
  }, [introDone, startExit]);

  // Exit sequence
  useEffect(() => {
    if (phase !== 'exit') return undefined;
    const t1 = setTimeout(() => setIntroDone(true), 150); // hero starts while the curtain opens
    const t2 = setTimeout(() => setPhase('gone'), 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase, setIntroDone]);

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

  if (phase === 'gone' || (introDone && phase === 'run')) return null;

  const exiting = phase === 'exit';
  const half = { position: 'absolute', left: 0, right: 0, height: '50.5%', background: '#07080B' };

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
        pointerEvents: exiting ? 'none' : 'auto',
        cursor: 'pointer',
      }}
    >
      <motion.div
        style={{ ...half, top: 0 }}
        animate={{ y: exiting ? '-100%' : '0%' }}
        transition={{ duration: 0.8, ease: CURTAIN_EASE, delay: exiting ? 0.15 : 0 }}
      />
      <motion.div
        style={{ ...half, bottom: 0 }}
        animate={{ y: exiting ? '100%' : '0%' }}
        transition={{ duration: 0.8, ease: CURTAIN_EASE, delay: exiting ? 0.15 : 0 }}
      />

      <motion.div
        animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 0.96 : 1 }}
        transition={{ duration: 0.35 }}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '28px',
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
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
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
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            PP
          </motion.text>
        </svg>

        <div
          style={{
            width: 220,
            height: 1,
            background: 'var(--line)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'var(--accent)',
              transformOrigin: 'left',
            }}
          />
        </div>

        <p
          className="font-mono"
          style={{
            height: 16,
            fontSize: 11,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          {STATUS[step]}
        </p>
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
