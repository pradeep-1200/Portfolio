import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolio';
import { Mail, Phone, MapPin, Send, Download, CheckCircle2, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

function ContactItem({ icon: Icon, label, value, href }) {
  return (
    <motion.a
      href={href || '#'}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noreferrer' : undefined}
      whileHover={{ x: 4, borderColor: 'rgba(93,169,255,0.25)' }}
      style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: 16, borderRadius: 14,
        background: 'rgba(17,17,17,0.5)', border: '1px solid rgba(255,255,255,0.06)',
        textDecoration: 'none', transition: 'all 0.25s ease',
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(93,169,255,0.08)', border: '1px solid rgba(93,169,255,0.14)', flexShrink: 0,
      }}>
        <Icon size={16} style={{ color: 'var(--accent-blue)' }} />
      </div>
      <div>
        <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{label}</p>
        <p className="font-space" style={{ fontWeight: 500, fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2 }}>{value}</p>
      </div>
    </motion.a>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    
    // Web3Forms API endpoint
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "078d65da-0075-4cab-a660-f28104fb77a2",
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStatus('success');
        setTimeout(() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }, 3000);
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
    background: 'rgba(17,17,17,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10,
    color: 'var(--text-primary)', fontFamily: '"Space Grotesk", sans-serif',
    fontSize: '0.875rem', padding: '12px 14px', width: '100%', outline: 'none',
    transition: 'border-color 0.2s ease', boxSizing: 'border-box',
  };
  const onFocus = e => e.target.style.borderColor = 'rgba(93,169,255,0.4)';
  const onBlur  = e => e.target.style.borderColor = 'rgba(255,255,255,0.08)';

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div>
          <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 6 }}>NAME</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required style={base} onFocus={onFocus} onBlur={onBlur} />
        </div>
        <div>
          <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 6 }}>EMAIL</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required style={base} onFocus={onFocus} onBlur={onBlur} />
        </div>
      </div>
      <div>
        <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 6 }}>SUBJECT</label>
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" required style={base} onFocus={onFocus} onBlur={onBlur} />
      </div>
      <div>
        <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 6 }}>MESSAGE</label>
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." required rows={5} style={{ ...base, resize: 'vertical', minHeight: 110 }} onFocus={onFocus} onBlur={onBlur} />
      </div>
      <motion.button
        type="submit"
        disabled={status === 'sending' || status === 'success'}
        className="btn-primary"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px 24px', opacity: status === 'sending' ? 0.7 : 1 }}
        whileHover={status === 'idle' ? { scale: 1.02, y: -2 } : {}}
        whileTap={status === 'idle' ? { scale: 0.98 } : {}}
      >
        {status === 'idle'    && <><Send size={14} /> Send Message</>}
        {status === 'sending' && <><motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} /> Sending...</>}
        {status === 'success' && <><CheckCircle2 size={14} /> Message Sent!</>}
        {status === 'error'   && <><AlertCircle size={14} /> Try Again</>}
      </motion.button>
    </form>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 80%, rgba(93,169,255,0.04) 0%, transparent 100%)',
      }} />
      <div className="content-wrap">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 56, textAlign: 'center' }}
        >
          <p className="section-subtitle" style={{ marginBottom: 12 }}>06 — Contact</p>
          <h2 className="section-title">
            Let's <span className="gradient-text-blue">Connect</span>
          </h2>
          <p className="font-space" style={{ fontSize: '0.88rem', marginTop: 14, color: 'var(--text-muted)', maxWidth: 480, margin: '14px auto 0' }}>
            Open to internships, full-time roles, and interesting collaborations. Drop me a message — I read every one.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40 }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.65 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <ContactItem icon={Mail}       label="EMAIL"    value={PERSONAL_INFO.email}    href={`mailto:${PERSONAL_INFO.email}`} />
            <ContactItem icon={Phone}      label="PHONE"    value={PERSONAL_INFO.phone}    href={`tel:${PERSONAL_INFO.phone}`} />
            <ContactItem icon={MapPin}     label="LOCATION" value={PERSONAL_INFO.location} />
            <ContactItem icon={GithubIcon} label="GITHUB"   value={`@${PERSONAL_INFO.github.split('/').pop()}`}   href={PERSONAL_INFO.github} />
            <ContactItem icon={LinkedinIcon} label="LINKEDIN" value={`@${PERSONAL_INFO.linkedin.split('/').pop()}`} href={PERSONAL_INFO.linkedin} />


            <div style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: 16, borderRadius: 14,
              background: 'rgba(93,169,255,0.05)', border: '1px solid rgba(93,169,255,0.12)',
            }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', animation: 'pulse 2s infinite', flexShrink: 0 }} />
              <p className="font-space" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Currently available for new opportunities
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.65 }}
            className="glass-card"
            style={{ padding: 28 }}
          >
            <h3 className="font-space" style={{ fontWeight: 600, fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: 24 }}>
              Send a Message
            </h3>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
