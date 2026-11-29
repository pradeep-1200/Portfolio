import { useEffect, useRef, useState } from 'react';

export default function MouseGlow() {
  const glowRef = useRef(null);
  const [enabled] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(hover: none)').matches
  );

  useEffect(() => {
    if (!enabled) return;
    const glow = glowRef.current;
    if (!glow) return;

    let rafId;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const lerp = (a, b, n) => a + (b - a) * n;

    const animate = () => {
      currentX = lerp(currentX, targetX, 0.08);
      currentY = lerp(currentY, targetY, 0.08);
      glow.style.left = `${currentX}px`;
      glow.style.top = `${currentY}px`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    animate();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed pointer-events-none z-10"
      style={{
        width: 360,
        height: 360,
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(94, 234, 212, 0.03) 0%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        transition: 'opacity 0.3s ease',
      }}
    />
  );
}
