import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeWriter } from '../hooks/useAnimations';
import { ArrowDown, Download, ExternalLink, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

// ─── Animated Orb / Developer Sphere ───────────────────────
function DevOrb() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const SIZE = canvas.width;
    let animId;
    let t = 0;

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      angle: (i / 28) * Math.PI * 2,
      radius: 30 + Math.random() * 90,
      speed: (Math.random() - 0.5) * 0.008,
      orbitTilt: Math.random() * Math.PI,
      size: Math.random() * 2.5 + 0.5,
    }));

    function getNodePos(n, frame) {
      const a = n.angle + frame * n.speed;
      const cos = Math.cos(a);
      const sin = Math.sin(a) * Math.cos(n.orbitTilt);
      return {
        x: SIZE / 2 + cos * n.radius,
        y: SIZE / 2 + sin * n.radius,
        depth: Math.sin(a) * Math.sin(n.orbitTilt),
      };
    }

    function draw() {
      ctx.clearRect(0, 0, SIZE, SIZE);

      // Outer glow rings
      [160, 130, 100].forEach((r, i) => {
        const alpha = [0.04, 0.06, 0.08][i];
        ctx.beginPath();
        ctx.arc(SIZE / 2, SIZE / 2, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(93,169,255,${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Rotating ring (ellipse)
      ctx.save();
      ctx.translate(SIZE / 2, SIZE / 2);
      ctx.rotate(t * 0.004);
      ctx.scale(1, 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, 130, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(124,92,255,0.12)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(SIZE / 2, SIZE / 2);
      ctx.rotate(-t * 0.003);
      ctx.scale(0.3, 1);
      ctx.beginPath();
      ctx.arc(0, 0, 120, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(93,169,255,0.1)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Connections
      const positions = nodes.map(n => getNodePos(n, t));
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = positions[i], b = positions[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 80) {
            const alpha = (1 - dist / 80) * 0.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(93,169,255,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Nodes
      positions.forEach((p, i) => {
        const depth = (positions[i].depth + 1) / 2;
        const r = nodes[i].size * (0.5 + depth * 0.8);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(93,169,255,${0.3 + depth * 0.5})`;
        ctx.fill();
      });

      // Central sphere core
      const coreGrad = ctx.createRadialGradient(SIZE / 2 - 10, SIZE / 2 - 10, 2, SIZE / 2, SIZE / 2, 55);
      coreGrad.addColorStop(0, 'rgba(200,220,255,0.12)');
      coreGrad.addColorStop(0.4, 'rgba(93,169,255,0.06)');
      coreGrad.addColorStop(1, 'rgba(124,92,255,0.02)');
      ctx.beginPath();
      ctx.arc(SIZE / 2, SIZE / 2, 55, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      // Floating code snippets around
      ctx.font = '10px "JetBrains Mono", monospace';
      const snippets = ['</>','{}', '()', '=>', '[]', '::'];
      snippets.forEach((s, i) => {
        const angle = (i / snippets.length) * Math.PI * 2 + t * 0.006;
        const r = 145;
        const x = SIZE / 2 + Math.cos(angle) * r;
        const y = SIZE / 2 + Math.sin(angle) * r * 0.6;
        const alpha = (Math.sin(angle + t * 0.01) + 1) / 2 * 0.4 + 0.1;
        ctx.fillStyle = `rgba(93,169,255,${alpha})`;
        ctx.fillText(s, x - 8, y + 4);
      });

      t++;
      animId = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={340}
      height={340}
      style={{ display: 'block', maxWidth: '100%' }}
    />
  );
}

// ─── Scroll Indicator ────────────────────────────────────────
function ScrollIndicator() {
  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.2 }}
    >
      <span className="font-mono text-xs" style={{ color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
        scroll
      </span>
      <motion.div
        className="w-px h-10"
        style={{ background: 'linear-gradient(to bottom, rgba(93,169,255,0.6), transparent)' }}
        animate={{ scaleY: [1, 0.4, 1], opacity: [0.8, 0.3, 0.8] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={14} style={{ color: 'var(--accent-blue)' }} />
      </motion.div>
    </motion.div>
  );
}

// ─── Floating code decoration ────────────────────────────────
function FloatingCode({ code, style }) {
  return (
    <motion.div
      className="absolute font-mono text-xs pointer-events-none select-none"
      style={{ color: 'rgba(93,169,255,0.12)', ...style }}
      animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 5 + Math.random() * 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {code}
    </motion.div>
  );
}

// ─── Main Hero ───────────────────────────────────────────────
export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* Floating code decor */}
      <FloatingCode code="const dev = () => {'{'}" style={{ top: '18%', left: '4%' }} />
      <FloatingCode code="import React from 'react'" style={{ top: '30%', left: '2%', fontSize: '11px' }} />
      <FloatingCode code="npm run build" style={{ bottom: '30%', left: '5%' }} />
      <FloatingCode code="git push origin main" style={{ top: '20%', right: '3%' }} />
      <FloatingCode code="flutter run --release" style={{ bottom: '35%', right: '4%' }} />
      <FloatingCode code="01101101" style={{ top: '55%', left: '8%', letterSpacing: '3px' }} />
      <FloatingCode code="[ ] { } ( ) =>" style={{ bottom: '20%', right: '8%' }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      <div className="content-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 48, alignItems: 'center', minHeight: 'calc(100vh - 80px)', paddingTop: 32, paddingBottom: 80 }}>
          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Greeting badge */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <div className="tag flex items-center gap-2">
                <span style={{ animation: 'pulse 2s infinite', display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-blue)', boxShadow: '0 0 6px var(--accent-blue)' }} />
                <span className="font-mono">Available for opportunities</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants}>
              <p className="font-space" style={{ fontSize: '1rem', marginBottom: 8, color: 'var(--text-muted)', letterSpacing: '0.06em', fontWeight: 300 }}>
                Hello, I'm
              </p>
              <h1 style={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.0,
                fontSize: 'clamp(3.6rem, 8vw, 6.5rem)',
                whiteSpace: 'nowrap',
              }}>
                <span className="gradient-text">Pradeep</span>{' '}
                <span style={{ color: 'var(--text-primary)' }}>P</span>
              </h1>
            </motion.div>

            {/* Typing roles */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 min-h-[2rem]">
              <span className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>&gt;</span>
              <span className="font-space font-medium text-xl" style={{ color: 'var(--accent-blue)' }}>
                <TypeWriter sequences={PERSONAL_INFO.roles} speed={65} deleteSpeed={35} pauseMs={2000} />
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="font-space text-base leading-relaxed max-w-md"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <motion.button
                className="btn-primary flex items-center gap-2"
                onClick={scrollToProjects}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Code2 size={14} />
                View Projects
              </motion.button>
              <motion.a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="btn-secondary flex items-center gap-2"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                style={{ textDecoration: 'none' }}
              >
                <Download size={14} />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social quick links */}
            <motion.div variants={itemVariants} className="flex gap-5 pt-2">
              {[
                { label: 'GitHub', url: PERSONAL_INFO.github },
                { label: 'LinkedIn', url: PERSONAL_INFO.linkedin },
                { label: 'LeetCode', url: PERSONAL_INFO.leetcode },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs flex items-center gap-1 transition-colors duration-200"
                  style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  {s.label}
                  <ExternalLink size={10} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center justify-center relative"
          >
            {/* Glow behind orb */}
            <div
              className="absolute"
              style={{
                width: 280,
                height: 280,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(93,169,255,0.08) 0%, rgba(124,92,255,0.05) 50%, transparent 70%)',
                filter: 'blur(30px)',
              }}
            />
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
              style={{ filter: 'drop-shadow(0 0 30px rgba(93,169,255,0.2))' }}
            >
              <DevOrb />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ScrollIndicator />
      </div>
    </section>
  );
}
