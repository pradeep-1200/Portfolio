import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { AnimatedCount } from '../hooks/useAnimations';
import { PERSONAL_INFO, STATS, EDUCATION } from '../data/portfolio';
import { GraduationCap, Layers, Smartphone, Brain } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="glass-card p-5 text-center"
      whileHover={{ scale: 1.04, y: -4 }}
    >
      <div className="font-space font-bold text-3xl" style={{ color: 'var(--accent-blue)' }}>
        {inView ? (
          <AnimatedCount end={stat.value} duration={2500} suffix={stat.suffix} separator="," />
        ) : '0'}
      </div>
      <div className="font-space text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
    </motion.div>
  );
}

function HighlightBadge({ icon: Icon, label }) {
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '8px 12px', borderRadius: 10,
        background: 'rgba(93,169,255,0.06)', border: '1px solid rgba(93,169,255,0.12)',
      }}
    >
      <Icon size={13} style={{ color: 'var(--accent-blue)', flexShrink: 0 }} />
      <span className="font-space" style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
        {label}
      </span>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="content-wrap">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 56 }}
        >
          <p className="section-subtitle" style={{ marginBottom: 12 }}>01 — About</p>
          <h2 className="section-title">
            Who I <span className="gradient-text-blue">Am</span>
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 64, alignItems: 'start' }}>

          {/* Left — Terminal + Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {/* Terminal card */}
            <motion.div
              custom={0} variants={fadeUp} initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <div style={{
                borderRadius: 20, overflow: 'hidden', maxWidth: 420,
                background: 'linear-gradient(135deg, #0d1117 0%, #111827 50%, #0d1117 100%)',
                border: '1px solid rgba(93,169,255,0.12)',
              }}>
                <div style={{ padding: '16px 20px 20px' }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                    {['#FF5F57','#FEBC2E','#28C840'].map(c => (
                      <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c, opacity: 0.8 }} />
                    ))}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      { prompt: '$ ', code: 'whoami', color: 'var(--accent-blue)' },
                      { prompt: '',   code: 'Pradeep P', color: 'var(--text-primary)' },
                      { prompt: '$ ', code: 'cat skills.txt', color: 'var(--accent-blue)' },
                      { prompt: '',   code: 'MERN | Flutter | DSA', color: '#7C5CFF' },
                      { prompt: '$ ', code: 'echo $PASSION', color: 'var(--accent-blue)' },
                      { prompt: '',   code: '"Building things that matter"', color: '#5DA9FF' },
                    ].map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + i * 0.12 }}
                        style={{ color: line.color }}
                      >
                        <span style={{ color: '#5DA9FF', opacity: 0.5 }}>{line.prompt}</span>
                        {line.code}
                      </motion.div>
                    ))}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: 1.2 }}
                      style={{ color: 'var(--accent-blue)' }}
                    >
                      <span style={{ color: '#5DA9FF', opacity: 0.5 }}>$ </span>
                      <span style={{ animation: 'cursorBlink 1s step-end infinite' }}>▌</span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats grid */}
            <div className="grid-2">
              {STATS.map((stat, i) => <StatCard key={stat.label} stat={stat} index={i + 1} />)}
            </div>
          </div>

          {/* Right — Text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <motion.p
              custom={1} variants={fadeUp} initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-space"
              style={{ fontSize: '0.95rem', lineHeight: 2, color: 'var(--text-secondary)' }}
            >
              {PERSONAL_INFO.about}
            </motion.p>

            {/* Expertise */}
            <motion.div custom={2} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              <p className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 12 }}>
                EXPERTISE
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[
                  { icon: Layers,     label: 'Full Stack Development' },
                  { icon: Smartphone, label: 'Flutter / Mobile Apps' },
                  { icon: Brain,      label: 'Data Structures & Algorithms' },
                  { icon: Layers,     label: 'MERN Stack' },
                  { icon: Layers,     label: 'REST API Design' },
                  { icon: Layers,     label: 'React & Node.js' },
                ].map(h => <HighlightBadge key={h.label} icon={h.icon} label={h.label} />)}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div custom={3} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              <p className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 16 }}>
                EDUCATION
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {EDUCATION.map((edu, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 12,
                    padding: 16, borderRadius: 12,
                    background: 'rgba(17,17,17,0.6)', border: '1px solid var(--border-subtle)',
                  }}>
                    <GraduationCap size={15} style={{ color: 'var(--accent-blue)', marginTop: 2, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                        <p className="font-space" style={{ fontWeight: 500, fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                          {edu.institution}
                        </p>
                        <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                          {edu.period}
                        </span>
                      </div>
                      <p className="font-space" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        {edu.degree}
                      </p>
                      <span className="tag" style={{ fontSize: '0.68rem', padding: '2px 8px', display: 'inline-block', marginTop: 8 }}>
                        {edu.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
