import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ACHIEVEMENTS, CODING_PROFILES, CERTIFICATIONS } from '../data/portfolio';
import { Trophy, ExternalLink, Award, Code2 } from 'lucide-react';

// ── Achievement Card ──────────────────────────────────────
function AchievementCard({ ach, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="glass-card"
      style={{ padding: 20, position: 'relative', overflow: 'hidden' }}
      whileHover={{ y: -4, borderColor: 'rgba(93,169,255,0.2)' }}
    >
      {ach.highlight && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, var(--accent-blue), transparent)',
        }} />
      )}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 12, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0,
          background: 'rgba(17,17,17,0.8)', border: '1px solid var(--border-subtle)',
        }}>
          {ach.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
            <div>
              <h3 className="font-space" style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                {ach.title}
              </h3>
              <p className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-blue)', marginTop: 2 }}>
                {ach.subtitle}
              </p>
            </div>
            <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', flexShrink: 0 }}>
              {ach.year}
            </span>
          </div>
          <p className="font-space" style={{ fontSize: '0.78rem', marginTop: 8, lineHeight: 1.6, color: 'var(--text-muted)' }}>
            {ach.description}
          </p>
          {ach.url && (
            <a
              href={ach.url} target="_blank" rel="noreferrer"
              className="font-mono"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, padding: '6px 12px', borderRadius: 8,
                background: 'rgba(93,169,255,0.06)', border: '1px solid rgba(93,169,255,0.15)', color: 'var(--accent-blue)',
                textDecoration: 'none', fontSize: '0.72rem',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(93,169,255,0.12)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(93,169,255,0.06)'}
            >
              <ExternalLink size={11} /> View Certificate
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Coding Profile Card ───────────────────────────────────
function ProfileCard({ profile, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.3 + index * 0.09 }}
      className="glass-card"
      style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}
      whileHover={{ y: -5, borderColor: `${profile.color}28` }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `${profile.color}12`, border: `1px solid ${profile.color}22`,
          }}>
            <Code2 size={15} style={{ color: profile.color }} />
          </div>
          <div>
            <p className="font-space" style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
              {profile.platform}
            </p>
            <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              @{profile.username}
            </p>
          </div>
        </div>
        <motion.a
          href={profile.url} target="_blank" rel="noreferrer"
          whileHover={{ scale: 1.1 }}
          style={{
            width: 28, height: 28, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)', textDecoration: 'none',
          }}
        >
          <ExternalLink size={12} />
        </motion.a>
      </div>

      {profile.stats ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {profile.stats.map(stat => (
            <div key={stat.label} style={{
              textAlign: 'center', padding: '8px 4px', borderRadius: 8,
              background: 'rgba(17,17,17,0.6)', border: '1px solid var(--border-subtle)',
            }}>
              <div className="font-space" style={{ fontWeight: 700, fontSize: '0.82rem', color: profile.color }}>
                {stat.value}
              </div>
              <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      ) : profile.subtitle ? (
        <div style={{
          textAlign: 'center', padding: '12px 8px', borderRadius: 8,
          background: 'rgba(17,17,17,0.6)', border: '1px solid var(--border-subtle)',
        }}>
          <div className="font-space" style={{ fontWeight: 600, fontSize: '0.9rem', color: profile.color, letterSpacing: '0.5px' }}>
            {profile.subtitle}
          </div>
        </div>
      ) : null}

      <p className="font-space" style={{ fontSize: '0.75rem', lineHeight: 1.55, color: 'var(--text-muted)' }}>
        {profile.description}
      </p>

      <a
        href={profile.url} target="_blank" rel="noreferrer"
        className="font-mono"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '8px 0', borderRadius: 10,
          background: `${profile.color}08`, border: `1px solid ${profile.color}1a`,
          color: profile.color, textDecoration: 'none', fontSize: '0.72rem',
          transition: 'background 0.2s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.background = `${profile.color}14`}
        onMouseLeave={e => e.currentTarget.style.background = `${profile.color}08`}
      >
        <ExternalLink size={11} /> View Profile
      </a>
    </motion.div>
  );
}

// ── Certification Card ────────────────────────────────────
function CertCard({ cert, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.5 + index * 0.08 }}
      className="glass-card"
      style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14, position: 'relative', overflow: 'hidden' }}
      whileHover={{ x: 3, borderColor: `${cert.color}28` }}
    >
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 2,
        background: `linear-gradient(to bottom, transparent, ${cert.color}, transparent)`,
      }} />
      <div style={{
        width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        background: `${cert.color}10`, border: `1px solid ${cert.color}22`,
      }}>
        <Award size={15} style={{ color: cert.color }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p className="font-space" style={{ fontWeight: 500, fontSize: '0.85rem', color: 'var(--text-primary)' }}>
          {cert.title}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
          <span className="font-mono" style={{ fontSize: '0.7rem', color: cert.color }}>{cert.issuer}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>·</span>
          <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{cert.year}</span>
        </div>
      </div>
      <a
        href={cert.url} target="_blank" rel="noreferrer"
        className="font-mono"
        style={{
          display: 'flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 8,
          background: `${cert.color}0a`, border: `1px solid ${cert.color}22`, color: cert.color,
          textDecoration: 'none', fontSize: '0.7rem', flexShrink: 0,
        }}
      >
        <ExternalLink size={10} /> View
      </a>
    </motion.div>
  );
}

// ── Section header ────────────────────────────────────────
function SectionHead({ tag, title, blue, inView, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      style={{ marginBottom: 36 }}
    >
      <p className="section-subtitle" style={{ marginBottom: 10 }}>{tag}</p>
      <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>
        {title} <span className="gradient-text-blue">{blue}</span>
      </h2>
    </motion.div>
  );
}

// ── Main ─────────────────────────────────────────────────
export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(124,92,255,0.03) 0%, transparent 100%)',
      }} />
      <div className="content-wrap" ref={ref}>

        {/* ── Achievements ── */}
        <SectionHead tag="05 — Achievements" title="Milestones &" blue="Recognition" inView={inView} />
        <div className="grid-2" style={{ marginBottom: 72 }}>
          {ACHIEVEMENTS.map((ach, i) => (
            <AchievementCard key={ach.title} ach={ach} index={i} inView={inView} />
          ))}
        </div>

        {/* ── Developer Profiles ── */}
        <SectionHead tag="Developer Profiles" title="Coding," blue="Collaboration & Networking" inView={inView} delay={0.1} />
        <div className="grid-4" style={{ marginBottom: 72 }}>
          {CODING_PROFILES.map((p, i) => (
            <ProfileCard key={p.platform} profile={p} index={i} inView={inView} />
          ))}
        </div>

        {/* ── Certifications ── */}
        <SectionHead tag="Certifications" title="My" blue="Credentials" inView={inView} delay={0.2} />
        <div className="grid-2">
          {CERTIFICATIONS.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
