/**
 * Reusable animation utilities — no 3rd-party animation lib dependencies.
 * These replace react-countup and react-type-animation to avoid
 * ESM/CJS interop issues with Vite 8 + React 19.
 */

import { useState, useEffect, useRef } from 'react';

// ── Animated counter (replaces react-countup) ──────────────
function useCountUp(end, { duration = 2000, start = 0, decimals = 0 } = {}) {
  const [value, setValue] = useState(start);
  const frameRef = useRef(null);

  useEffect(() => {
    const startTime = performance.now();
    const range = end - start;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = start + range * eased;
      setValue(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, start, duration, decimals]);

  return value;
}

export function AnimatedCount({ end, duration = 2500, suffix = '', separator = ',' }) {
  const value = useCountUp(end, { duration });
  const formatted = separator
    ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : value.toString();
  return <>{formatted}{suffix}</>;
}

// ── Typing animation (replaces react-type-animation) ───────
export function TypeWriter({ sequences, speed = 60, deleteSpeed = 35, pauseMs = 1800 }) {
  const [display, setDisplay] = useState('');
  const [phase, setPhase] = useState('typing'); // typing | pausing | deleting
  const [seqIdx, setSeqIdx] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const current = sequences[seqIdx % sequences.length];

    if (phase === 'typing') {
      if (display.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplay(current.slice(0, display.length + 1));
        }, speed);
      } else {
        timeoutRef.current = setTimeout(() => setPhase('pausing'), pauseMs);
      }
    } else if (phase === 'pausing') {
      timeoutRef.current = setTimeout(() => setPhase('deleting'), 200);
    } else if (phase === 'deleting') {
      if (display.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplay(d => d.slice(0, -1));
        }, deleteSpeed);
      } else {
        timeoutRef.current = setTimeout(() => {
          setSeqIdx(i => i + 1);
          setPhase('typing');
        }, deleteSpeed);
      }
    }

    return () => clearTimeout(timeoutRef.current);
  }, [display, phase, seqIdx, sequences, speed, deleteSpeed, pauseMs]);

  return (
    <span>
      {display}
      <span
        style={{
          display: 'inline-block',
          width: '2px',
          height: '1em',
          background: 'var(--accent-blue)',
          marginLeft: '2px',
          verticalAlign: 'text-bottom',
          animation: 'cursorBlink 1s step-end infinite',
        }}
      />
    </span>
  );
}
