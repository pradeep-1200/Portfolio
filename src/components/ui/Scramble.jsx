import { useEffect, useRef, useState } from 'react';
import { useMotionMode } from '../../hooks/useMotionMode';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/_-';

/** Text "decodes" left to right. Use on monospace labels. Re-run by changing `trigger`. */
export default function Scramble({ text, run = true, trigger = 0, duration = 700, className, style }) {
  const full = useMotionMode() === 'full';
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  useEffect(() => {
    if (!full || !run) {
      return undefined;
    }
    const chars = text.split('');
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const locked = Math.floor(p * chars.length);
      setOut(
        chars
          .map((c, i) =>
            c === ' ' || c === '—' || c === '·' || i < locked
              ? c
              : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join('')
      );
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [text, run, trigger, duration, full]);

  const displayed = !full || !run ? text : out;

  return (
    <span className={className} style={style} aria-label={text}>
      <span aria-hidden="true">{displayed}</span>
    </span>
  );
}
