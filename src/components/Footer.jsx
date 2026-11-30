import { PERSONAL_INFO, NAV_LINKS } from '../data/portfolio';
import { GithubIcon, LinkedinIcon, LeetcodeIcon, SkillrackIcon } from './Icons';
import Reveal from './ui/Reveal';

const FOOTER_SOCIALS = [
  { label: 'GitHub', href: PERSONAL_INFO.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: LinkedinIcon },
  { label: 'LeetCode', href: PERSONAL_INFO.leetcode, Icon: LeetcodeIcon },
  { label: 'SkillRack', href: PERSONAL_INFO.skillrack, Icon: SkillrackIcon },
];

export default function Footer() {
  const scrollTo = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--line)',
        marginTop: '40px',
      }}
    >
      <Reveal y={0}>
        <div
          className="content-wrap"
          style={{
            paddingTop: '40px',
            paddingBottom: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          {/* Main row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Left: PP monogram + copyright */}
            <div className="flex items-center gap-3">
              <span
                className="font-space flex items-center justify-center shrink-0"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  border: '1px solid var(--line-strong)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                PP
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                }}
              >
                © {new Date().getFullYear()} {PERSONAL_INFO.name}
              </span>
            </div>

            {/* Middle: NAV_LINKS */}
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap lg:flex-nowrap items-center gap-x-4 gap-y-2" style={{ listStyle: 'none' }}>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className="focus-ring link-draw"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '2px 0',
                        fontSize: '0.84rem',
                        color: 'var(--text-muted)',
                        transition: 'color 0.2s ease, background-size 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = 'var(--text-primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'var(--text-muted)';
                      }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right: Socials */}
            <div className="flex flex-wrap items-center gap-2.5">
              {FOOTER_SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="focus-ring"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '9999px',
                    border: '1px solid var(--line)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                    e.currentTarget.style.borderColor = 'var(--line-strong)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.borderColor = 'var(--line)';
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Bottom mono line */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              paddingTop: '20px',
              borderTop: '1px solid var(--line)',
            }}
          >
            <p
              className="font-mono"
              style={{
                fontSize: '11px',
                letterSpacing: '0.08em',
                color: 'var(--text-muted)',
              }}
            >
              Built with React &amp; Vite
            </p>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-mono focus-ring back-top"
              style={{
                fontSize: '11px',
                letterSpacing: '0.08em',
                color: 'var(--text-muted)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              Back to top <span className="arrow-up">↑</span>
            </button>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
