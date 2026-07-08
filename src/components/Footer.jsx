import { motion } from 'framer-motion';
import { PERSONAL_INFO, NAV_LINKS } from '../data/portfolio';
import { Mail, Heart, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const SOCIALS = [
  { icon: GithubIcon,   href: PERSONAL_INFO.github,   label: 'GitHub' },
  { icon: LinkedinIcon, href: PERSONAL_INFO.linkedin,  label: 'LinkedIn' },
  { icon: Mail,         href: `mailto:${PERSONAL_INFO.email}`, label: 'Email' },
];

export default function Footer() {
  const scrollTo = id => {
    document.getElementById(id.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(93,169,255,0.3), rgba(124,92,255,0.3), transparent)',
      }} />

      <div className="content-wrap" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 40 }}>

          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="font-mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-blue)' }}>&lt; /&gt;</span>
              <span className="font-space" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                {PERSONAL_INFO.firstName} {PERSONAL_INFO.lastName}
              </span>
            </div>
            <p className="font-space" style={{ fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--text-muted)', maxWidth: 230 }}>
              Full Stack & Flutter Developer. Building things that matter.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  whileHover={{ y: -3 }}
                  style={{
                    width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                    color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 18 }}>
              NAVIGATION
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 10, columnGap: 16 }}>
              {NAV_LINKS.map(link => (
                <button key={link.label} onClick={() => scrollTo(link.href)}
                  className="font-space"
                  style={{
                    fontSize: '0.85rem', color: 'var(--text-muted)', background: 'none',
                    border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stack */}
          <div>
            <p className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 18 }}>
              BUILT WITH
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'].map(t => (
                <span key={t} className="tag" style={{ fontSize: '0.68rem' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider" style={{ marginBottom: 24 }} />

        {/* Bottom bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <p className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
            Made with <Heart size={11} fill="#ff6b6b" style={{ color: '#ff6b6b' }} /> by <span style={{ color: 'var(--accent-blue)' }}>{PERSONAL_INFO.firstName}</span>
          </p>
          <p className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono"
            style={{
              fontSize: '0.75rem', color: 'var(--text-muted)', background: 'none', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            <Code2 size={11} /> Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
