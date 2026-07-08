import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROJECTS } from '../data/portfolio';
import { ExternalLink, ArrowUpRight, Star } from 'lucide-react';
import { GithubIcon } from './Icons';

// ── 3D Tilt Card ──────────────────────────────────────────
function TiltCard({ children, style }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xS = useSpring(x, { stiffness: 200, damping: 25 });
  const yS = useSpring(y, { stiffness: 200, damping: 25 });
  const rotateX = useTransform(yS, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(xS, [-0.5, 0.5], ['-7deg', '7deg']);

  return (
    <motion.div
      ref={ref}
      onMouseMove={e => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000, height: '100%', ...style }}
    >
      {children}
    </motion.div>
  );
}

// ── Project Visual ────────────────────────────────────────
function ProjectVisual({ project }) {
  return (
    <div style={{
      height: 190, position: 'relative', overflow: 'hidden',
      background: `linear-gradient(135deg, #0d1117 0%, ${project.color}18 100%)`,
      borderBottom: `1px solid ${project.color}22`,
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(${project.color}12 1px, transparent 1px), linear-gradient(90deg, ${project.color}12 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${project.color}10, transparent)`,
      }} />
      {/* Mock browser */}
      <div style={{
        position: 'absolute', top: 18, left: '50%', transform: 'translateX(-50%)',
        width: '78%', background: 'rgba(17,17,17,0.92)',
        border: `1px solid ${project.color}28`, borderRadius: 10, padding: '8px 12px',
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
          {['#FF5F57','#FEBC2E','#28C840'].map(c => (
            <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
          ))}
        </div>
        {[80,55,70,45].map((w,i) => (
          <div key={i} style={{
            height: 4, width: `${w}%`, borderRadius: 2, marginBottom: 5,
            background: `${project.color}${i === 0 ? '55' : '20'}`,
          }} />
        ))}
      </div>
      <span className="font-mono" style={{
        position: 'absolute', bottom: 10, right: 12, fontSize: '0.68rem',
        background: `${project.color}14`, border: `1px solid ${project.color}28`,
        color: project.color, padding: '3px 8px', borderRadius: 5,
      }}>
        {project.tech[0]}
      </span>
      <span className="font-mono" style={{
        position: 'absolute', top: 10, left: 12, fontSize: '0.68rem',
        background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.05)',
        color: 'var(--text-muted)', padding: '3px 8px', borderRadius: 5,
      }}>
        {project.date}
      </span>
    </div>
  );
}

// ── Project Card ──────────────────────────────────────────
function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ height: '100%' }}
    >
      <TiltCard>
        <div
          className="glass-card"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
        >
          <ProjectVisual project={project} />
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
            {/* Title */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <h3 className="font-space" style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                  {project.title}
                </h3>
                <p className="font-mono" style={{ fontSize: '0.7rem', color: project.color, marginTop: 2 }}>
                  {project.subtitle}
                </p>
              </div>
              {project.featured && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  <Star size={11} style={{ color: '#FEBC2E', fill: '#FEBC2E' }} />
                  <span className="font-mono" style={{ fontSize: '0.68rem', color: '#FEBC2E' }}>Featured</span>
                </div>
              )}
            </div>
            {/* Description */}
            <p className="font-space" style={{ fontSize: '0.82rem', lineHeight: 1.65, color: 'var(--text-muted)', flex: 1 }}>
              {project.description}
            </p>
            {/* Features */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {project.features.slice(0, 3).map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: project.color, flexShrink: 0 }} />
                  <span className="font-space" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{f}</span>
                </div>
              ))}
            </div>
            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {project.tech.map(t => (
                <span key={t} className="font-mono" style={{
                  fontSize: '0.68rem', padding: '3px 8px', borderRadius: 5,
                  background: `${project.color}0e`, border: `1px solid ${project.color}22`,
                  color: project.color,
                }}>
                  {t}
                </span>
              ))}
            </div>
            <div className="divider" />
            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer"
                  className="font-mono"
                  style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <GithubIcon size={13} /> Code
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer"
                  className="font-mono"
                  style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <ExternalLink size={13} /> Live Demo
                </a>
              )}
              <motion.div style={{ marginLeft: 'auto' }} animate={{ x: hovered ? 3 : 0, y: hovered ? -3 : 0 }} transition={{ duration: 0.2 }}>
                <ArrowUpRight size={16} style={{ color: 'var(--text-muted)' }} />
              </motion.div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

// ── Main ─────────────────────────────────────────────────
export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [filter, setFilter] = useState('All');

  const allTags = ['All', ...new Set(PROJECTS.flatMap(p => p.tags))];
  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 50% at 30% 60%, rgba(93,169,255,0.03) 0%, transparent 100%)',
      }} />
      <div className="content-wrap">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-subtitle" style={{ marginBottom: 12 }}>03 — Projects</p>
          <h2 className="section-title">
            What I've <span className="gradient-text-blue">Built</span>
          </h2>
          <p className="font-space" style={{ fontSize: '0.85rem', marginTop: 12, color: 'var(--text-muted)', maxWidth: 480 }}>
            A selection of projects showcasing full-stack, mobile, and real-time application development.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.25 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 36 }}
        >
          {allTags.map(tag => (
            <button key={tag} onClick={() => setFilter(tag)}
              className="font-mono"
              style={{
                padding: '8px 18px', borderRadius: 10, fontSize: '0.75rem',
                background: filter === tag ? 'rgba(93,169,255,0.14)' : 'rgba(17,17,17,0.6)',
                border: filter === tag ? '1px solid rgba(93,169,255,0.35)' : '1px solid rgba(255,255,255,0.06)',
                color: filter === tag ? 'var(--accent-blue)' : 'var(--text-muted)',
                cursor: 'pointer', outline: 'none', transition: 'all 0.2s ease',
              }}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid-3">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="font-mono"
          style={{ marginTop: 40, textAlign: 'center', fontSize: '0.72rem', color: 'var(--text-muted)' }}
        >
          More projects coming soon · Add new ones to{' '}
          <span style={{ color: 'var(--accent-blue)' }}>src/data/portfolio.js</span>
        </motion.p>
      </div>
    </section>
  );
}
