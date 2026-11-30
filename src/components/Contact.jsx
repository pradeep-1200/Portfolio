import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { useMotionMode } from '../hooks/useMotionMode';
import { EASE, DUR } from '../lib/motion';
import { GithubIcon, LinkedinIcon } from './Icons';
import SpotlightCard from './ui/SpotlightCard';
import SectionHead from './ui/SectionHead';
import { Stagger, Item, useItemVariants } from './ui/Stagger';
import Magnetic from './ui/Magnetic';

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const full = useMotionMode() === 'full';

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Web3Forms API endpoint
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '078d65da-0075-4cab-a660-f28104fb77a2',
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setTimeout(() => {
          setStatus('idle');
          setForm({ name: '', email: '', subject: '', message: '' });
        }, 3000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const base = {
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid var(--line-strong)',
    borderRadius: 0,
    color: 'var(--text-primary)',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '0.92rem',
    padding: '10px 2px',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    boxSizing: 'border-box',
  };

  const onFocus = (e) => {
    e.target.style.borderColor = 'var(--accent)';
  };
  const onBlur = (e) => {
    e.target.style.borderColor = 'var(--line-strong)';
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="font-mono"
            style={{
              fontSize: '11px',
              color: 'var(--text-muted)',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '6px',
            }}
          >
            NAME
          </label>
          <input
            id="contact-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            style={base}
            onFocus={onFocus}
            onBlur={onBlur}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="font-mono"
            style={{
              fontSize: '11px',
              color: 'var(--text-muted)',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '6px',
            }}
          >
            EMAIL
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@email.com"
            required
            style={base}
            onFocus={onFocus}
            onBlur={onBlur}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="font-mono"
          style={{
            fontSize: '11px',
            color: 'var(--text-muted)',
            letterSpacing: '0.1em',
            display: 'block',
            marginBottom: '6px',
          }}
        >
          SUBJECT
        </label>
        <input
          id="contact-subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="What's this about?"
          required
          style={base}
          onFocus={onFocus}
          onBlur={onBlur}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="font-mono"
          style={{
            fontSize: '11px',
            color: 'var(--text-muted)',
            letterSpacing: '0.1em',
            display: 'block',
            marginBottom: '6px',
          }}
        >
          MESSAGE
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project..."
          required
          rows={4}
          style={{ ...base, resize: 'vertical', minHeight: '96px' }}
          onFocus={onFocus}
          onBlur={onBlur}
        />
      </div>

      <Magnetic style={{ display: 'block' }}>
        <button
          type="submit"
          disabled={status === 'sending' || status === 'success'}
          className="btn-primary focus-ring w-full"
          style={{
            padding: '12px 24px',
            opacity: status === 'sending' ? 0.7 : 1,
          }}
        >
          {status === 'idle' && (
            <>
              <Send size={14} />
              <span>Send Message</span>
            </>
          )}
          {status === 'sending' && (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                style={{
                  width: 15,
                  height: 15,
                  border: '2px solid rgba(7, 8, 11, 0.25)',
                  borderTopColor: '#07080B',
                  borderRadius: '50%',
                }}
              />
              <span>Sending...</span>
            </>
          )}
          {status === 'success' && (
            <>
              <CheckCircle2 size={14} />
              <span>Message Sent!</span>
            </>
          )}
          {status === 'error' && (
            <>
              <AlertCircle size={14} />
              <span>Try Again</span>
            </>
          )}
        </button>
      </Magnetic>

      <AnimatePresence mode="wait">
        {(status === 'success' || status === 'error') && (
          <motion.div
            key={status}
            role="status"
            aria-live="polite"
            initial={full ? { opacity: 0, y: 8 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={full ? { opacity: 0, y: -4 } : { opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE.out }}
            className="font-mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              borderRadius: '12px',
              border: '1px solid var(--line)',
              background: 'var(--bg-secondary)',
              fontSize: '12px',
              color: status === 'success' ? 'var(--accent)' : 'var(--text-secondary)',
            }}
          >
            {status === 'success' ? (
              <>
                <CheckCircle2 size={14} />
                <span>Thanks for reaching out — I&apos;ll reply soon.</span>
              </>
            ) : (
              <>
                <AlertCircle size={14} />
                <span>Something went wrong. Please try again.</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const leftVariants = useItemVariants({ x: -16, y: 0 });
  const rightVariants = useItemVariants({ x: 18, y: 0 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const rows = [
    {
      icon: Phone,
      label: 'PHONE',
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone}`,
    },
    {
      icon: MapPin,
      label: 'LOCATION',
      value: PERSONAL_INFO.location,
      href: null,
    },
    {
      icon: GithubIcon,
      label: 'GITHUB',
      value: `@${PERSONAL_INFO.github.split('/').pop()}`,
      href: PERSONAL_INFO.github,
    },
    {
      icon: LinkedinIcon,
      label: 'LINKEDIN',
      value: `@${PERSONAL_INFO.linkedin.split('/').pop()}`,
      href: PERSONAL_INFO.linkedin,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="content-wrap">
        <SectionHead
          id="contact-heading"
          n="06"
          label="Contact"
          title="Let's build something"
          em="useful"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6 items-start">
          {/* Left column: contact rows + status box */}
          <Stagger
            step={0.07}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            {/* Email row with Copy button */}
            <SpotlightCard
              as={motion.div}
              variants={leftVariants}
              style={{
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="focus-ring flex items-center gap-3.5 min-w-0"
                style={{ textDecoration: 'none', flex: 1 }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    border: '1px solid var(--line)',
                    background: 'var(--bg-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Mail size={15} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '10.5px',
                      letterSpacing: '0.1em',
                      color: 'var(--text-muted)',
                    }}
                  >
                    EMAIL
                  </div>
                  <div
                    className="truncate link-draw inline-block"
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-primary)',
                      fontWeight: 500,
                    }}
                  >
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="font-mono focus-ring inline-flex items-center gap-1.5 shrink-0"
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: '1px solid var(--line-strong)',
                  background: 'transparent',
                  color: copied ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: '11px',
                  cursor: 'pointer',
                  transition: `border-color ${DUR.micro}s ease, color ${DUR.micro}s ease`,
                }}
              >
                {copied ? (
                  <>
                    <Check size={12} />
                    <span>Copied ✓</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </SpotlightCard>

            {/* Other contact rows */}
            {rows.map(({ icon: Icon, label, value, href }) => {
              const isExternal = href?.startsWith('http');
              const inner = (
                <>
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        border: '1px solid var(--line)',
                        background: 'var(--bg-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <Icon size={15} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '10.5px',
                          letterSpacing: '0.1em',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {label}
                      </div>
                      <div
                        className={href ? 'link-draw inline-block' : undefined}
                        style={{
                          fontSize: '0.9rem',
                          color: 'var(--text-primary)',
                          fontWeight: 500,
                        }}
                      >
                        {value}
                      </div>
                    </div>
                  </div>
                  {isExternal && (
                    <ArrowUpRight
                      size={14}
                      className="arrow-ne"
                      style={{ color: 'var(--text-muted)', flexShrink: 0 }}
                    />
                  )}
                </>
              );

              if (href) {
                return (
                  <SpotlightCard
                    key={label}
                    as={motion.a}
                    variants={leftVariants}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="focus-ring"
                    style={{
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      textDecoration: 'none',
                    }}
                  >
                    {inner}
                  </SpotlightCard>
                );
              }

              return (
                <SpotlightCard
                  key={label}
                  as={motion.div}
                  variants={leftVariants}
                  style={{
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  {inner}
                </SpotlightCard>
              );
            })}

            {/* Status box */}
            <Item x={-16} y={0}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 18px',
                  borderRadius: '16px',
                  background: 'transparent',
                  border: '1px solid var(--line)',
                }}
              >
                <span
                  className="animate-pulse"
                  aria-hidden="true"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    flexShrink: 0,
                  }}
                />
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Currently available for new opportunities
                </p>
              </div>
            </Item>
          </Stagger>

          {/* Right column: form */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <SpotlightCard
              as={motion.div}
              variants={rightVariants}
              style={{ padding: '28px' }}
            >
              <h3
                className="font-space"
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: '20px',
                }}
              >
                Send a Message
              </h3>
              <ContactForm />
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
