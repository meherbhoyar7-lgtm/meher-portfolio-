import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import MagneticButton from '../components/cinematic/MagneticButton';
import SocialDashboard from '../components/dashboard/SocialDashboard';

const Contact = () => {
  const [status, setStatus] = useState('');

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending…');
    const form = e.target;
    const formData = new FormData(form);
    const formId = import.meta.env.VITE_FORMSPREE_ID;

    if (!formId || formId === 'YOUR_FORM_ID') {
      const name = formData.get('name') || '';
      const email = formData.get('email') || '';
      const message = formData.get('message') || '';
      window.location.href = `mailto:meherbhoyar7@gmail.com?subject=${encodeURIComponent(`Portfolio Message from ${name}`)}&body=${encodeURIComponent(`From: ${email}\n\n${message}`)}`;
      setStatus('Opening your email client…');
      form.reset();
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST', body: formData, headers: { Accept: 'application/json' },
      });
      if (response.ok) { setStatus("Sent — I'll get back to you soon."); form.reset(); }
      else { setStatus('Something went wrong. Email me at meherbhoyar7@gmail.com.'); }
    } catch {
      setStatus('Something went wrong. Email me at meherbhoyar7@gmail.com.');
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid var(--line-dark-strong)',
    padding: '16px 0',
    color: 'var(--white)',
    fontFamily: 'var(--font-sans)',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.3s',
  };

  return (
    <PageWrapper>
      <main style={{ minHeight: '100vh', paddingTop: '110px', background: 'var(--navy-deep)', color: 'var(--white)' }}>
        <div className="section-container" style={{ paddingBottom: '5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '4rem 5rem', alignItems: 'start' }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to="/" style={{ color: 'var(--white-soft)', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '2rem' }} data-cursor="Back">
                ← Back to Portfolio
              </Link>
              <h1 className="display-lg" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
                Let's{' '}
                <span className="serif-italic text-gradient-light">Talk.</span>
              </h1>
              <p style={{ color: 'var(--white-soft)', fontSize: '1.04rem', lineHeight: 1.75, maxWidth: '400px', marginBottom: '2rem' }}>
                Got a project, an internship lead, or just want to say hi — my inbox is always open.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a href="mailto:meherbhoyar7@gmail.com" className="btn-primary" data-cursor="Email">meherbhoyar7@gmail.com ↗</a>
                <a
                  href="#profiles"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#profiles')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-ghost"
                  data-cursor="Telemetry"
                >
                  Live Coding & Social Dashboard ↓
                </a>
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingTop: '1rem' }}
            >
              <input type="text" name="name" placeholder="Name" required style={inputStyle} onFocus={e => e.target.style.borderBottomColor = '#60a5fa'} onBlur={e => e.target.style.borderBottomColor = 'var(--line-dark-strong)'} />
              <input type="email" name="email" placeholder="Email" required style={inputStyle} onFocus={e => e.target.style.borderBottomColor = '#60a5fa'} onBlur={e => e.target.style.borderBottomColor = 'var(--line-dark-strong)'} />
              <textarea name="message" rows={5} placeholder="Message" required style={{ ...inputStyle, resize: 'vertical' }} onFocus={e => e.target.style.borderBottomColor = '#60a5fa'} onBlur={e => e.target.style.borderBottomColor = 'var(--line-dark-strong)'} />
              <div style={{ marginTop: '0.75rem' }}>
                <MagneticButton strength={0.2}>
                  <button type="submit" className="btn-primary" data-cursor="Send">Send message ↗</button>
                </MagneticButton>
              </div>
              {status && <p style={{ color: '#60a5fa', fontSize: '14px', margin: 0 }}>{status}</p>}
            </motion.form>
          </div>
        </div>

        <SocialDashboard />

        <footer style={{ borderTop: '1px solid var(--line-dark)', padding: '2rem 0' }}>
          <div className="section-container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--white-muted)' }}>© {new Date().getFullYear()} Meher Bhoyar</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--white-muted)' }}>KL University</span>
          </div>
        </footer>
      </main>
    </PageWrapper>
  );
};

export default Contact;
