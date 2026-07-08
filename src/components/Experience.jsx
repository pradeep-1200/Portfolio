import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolio';
import { Briefcase, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 80% 40%, rgba(93,169,255,0.03) 0%, transparent 100%)',
      }} />
      <div className="content-wrap-narrow">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 56 }}
        >
          <p className="section-subtitle" style={{ marginBottom: 12 }}>04 — Experience</p>
          <h2 className="section-title">
            Where I've <span className="gradient-text-blue">Worked</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div>
          {EXPERIENCE.map((exp, i) => {
            const isLast = i === EXPERIENCE.length - 1;
            return (
              <ExperienceItem key={exp.company + exp.role} exp={exp} index={i} isLast={isLast} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ exp, index, isLast }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} style={{ display: 'flex', gap: 28, marginBottom: isLast ? 0 : 32 }}>
      {/* Timeline column */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 20 }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.45, delay: index * 0.2 }}
          style={{
            width: 20, height: 20, borderRadius: '50%', flexShrink: 0, zIndex: 1,
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            boxShadow: '0 0 14px rgba(93,169,255,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Briefcase size={9} style={{ color: 'white' }} />
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
            style={{
              width: 1, flex: 1, minHeight: 48,
              background: 'linear-gradient(to bottom, rgba(93,169,255,0.4), rgba(124,92,255,0.2), transparent)',
              marginTop: 6, transformOrigin: 'top',
            }}
          />
        )}
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: index * 0.15 }}
        className="glass-card"
        style={{ flex: 1, padding: 24, marginBottom: isLast ? 0 : 8 }}
        whileHover={{ x: 4, borderColor: 'rgba(93,169,255,0.22)' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h3 className="font-space" style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                {exp.role}
              </h3>
              <span className="font-mono" style={{
                fontSize: '0.68rem', padding: '3px 8px', borderRadius: 6,
                background: 'rgba(93,169,255,0.08)', border: '1px solid rgba(93,169,255,0.15)',
                color: 'var(--accent-blue)',
              }}>
                {exp.duration}
              </span>
            </div>
            <p className="font-space" style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--accent-blue)', marginTop: 2 }}>
              {exp.company}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{exp.period}</span>
            {exp.certificateUrl && (
              <div style={{ marginTop: 4 }}>
                <a href={exp.certificateUrl} target="_blank" rel="noreferrer"
                  className="font-mono"
                  style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', fontSize: '0.72rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <ExternalLink size={10} /> Certificate
                </a>
              </div>
            )}
          </div>
        </div>

        <p className="font-space" style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 14 }}>
          {exp.description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
          {exp.highlights.map(h => (
            <div key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <CheckCircle2 size={12} style={{ color: 'var(--accent-blue)', marginTop: 2, flexShrink: 0 }} />
              <span className="font-space" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{h}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {exp.tech.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </motion.div>
    </div>
  );
}
