import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { SKILLS } from '../data/portfolio';

function SkillBar({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span className="font-space" style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
          {skill.name}
        </span>
        <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          style={{ position: 'absolute', inset: '0 auto 0 0', borderRadius: 2, background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-purple))' }}
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.2, delay: 0.15 + index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SKILLS[activeIdx];

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(124,92,255,0.03) 0%, transparent 100%)',
        }}
      />
      <div className="content-wrap">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-subtitle" style={{ marginBottom: 12 }}>02 — Skills</p>
          <h2 className="section-title">
            Technical <span className="gradient-text-blue">Arsenal</span>
          </h2>
          <p className="font-space" style={{ fontSize: '0.85rem', marginTop: 12, color: 'var(--text-muted)', maxWidth: 480 }}>
            A curated set of technologies I use to craft scalable and elegant solutions.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}
        >
          {SKILLS.map((cat, i) => (
            <motion.button
              key={cat.category}
              onClick={() => setActiveIdx(i)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '10px 18px', borderRadius: 12,
                background: i === activeIdx ? 'linear-gradient(135deg, rgba(93,169,255,0.15), rgba(124,92,255,0.1))' : 'rgba(17,17,17,0.6)',
                border: i === activeIdx ? '1px solid rgba(93,169,255,0.35)' : '1px solid rgba(255,255,255,0.06)',
                color: i === activeIdx ? 'var(--accent-blue)' : 'var(--text-muted)',
                fontFamily: '"Space Grotesk", sans-serif',
                fontSize: '0.82rem', fontWeight: 500,
                cursor: 'pointer', outline: 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <span style={{ marginRight: 6 }}>{cat.icon}</span>
              {cat.category}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="glass-card"
            style={{ padding: 32 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <span style={{ fontSize: '1.4rem' }}>{active.icon}</span>
              <h3 className="font-space" style={{ fontWeight: 600, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                {active.category}
              </h3>
              <span className="tag" style={{ marginLeft: 'auto' }}>{active.skills.length} skills</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
              {active.skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All-skills tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{ marginTop: 48 }}
        >
          <p className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textAlign: 'center', marginBottom: 20 }}>
            ALL TECHNOLOGIES
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
            {SKILLS.flatMap(c => c.skills).map((skill, i) => (
              <motion.span
                key={skill.name + i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.04 * i, duration: 0.25 }}
                whileHover={{ color: 'var(--accent-blue)', borderColor: 'rgba(93,169,255,0.3)', background: 'rgba(93,169,255,0.05)', scale: 1.06 }}
                className="font-mono"
                style={{
                  fontSize: '0.72rem', padding: '6px 12px', borderRadius: 6,
                  background: 'rgba(17,17,17,0.8)', border: '1px solid rgba(255,255,255,0.06)',
                  color: 'var(--text-muted)', cursor: 'default',
                  transition: 'all 0.2s ease',
                }}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          style={{ marginTop: 56 }}
        >
          <div className="glass-card" style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <p className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent-purple)', letterSpacing: '0.12em', textAlign: 'center' }}>
              CURRENTLY LEARNING
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
              {['System Design', 'Kubernetes', 'CI/CD', 'Microservices', 'AI Integration'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  whileHover={{ y: -2, background: 'rgba(124,92,255,0.1)' }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 10,
                    background: 'rgba(124,92,255,0.04)', border: '1px solid rgba(124,92,255,0.15)',
                    transition: 'all 0.2s ease', cursor: 'default'
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-purple)', boxShadow: '0 0 6px var(--accent-purple)' }} />
                  <span className="font-space" style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
