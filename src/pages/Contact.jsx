import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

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
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--line)',
    borderRadius: '12px',
    padding: '16px 20px',
    color: 'var(--white)',
    fontFamily: 'var(--font-sans)',
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color 0.3s',
  };

  return (
    <main style={{ minHeight: '100vh', paddingTop: '100px', background: 'var(--black)' }}>
      <div className="section-container" style={{ padding: '4rem var(--side-pad)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/" style={{ color: 'var(--white-soft)', textDecoration: 'none', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '2rem' }} data-cursor="link">
              ← Back
            </Link>
            <h1 className="display-lg" style={{ marginBottom: '1rem' }}>
              Let's <span className="text-gradient">Talk.</span>
            </h1>
            <p style={{ color: 'var(--white-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '400px', marginBottom: '2rem' }}>
              Got a project, an internship lead, or just want to say hi — my inbox is always open.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href="mailto:meherbhoyar7@gmail.com" className="btn-ghost" data-cursor="link">Email</a>
              <a href="https://github.com/meherbhoyar7-lgtm" target="_blank" rel="noopener noreferrer" className="btn-ghost" data-cursor="link">GitHub</a>
              <a href="https://www.linkedin.com/in/meher-bhoyar-0947b0240/" target="_blank" rel="noopener noreferrer" className="btn-ghost" data-cursor="link">LinkedIn</a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '14px', background: 'rgba(255,255,255,0.015)', padding: 'clamp(24px, 4vw, 40px)', borderRadius: '24px', border: '1px solid var(--line)' }}
          >
            <input type="text" name="name" placeholder="Name" required style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--accent)'} onBlur={e => e.target.style.borderColor = 'var(--line)'} />
            <input type="email" name="email" placeholder="Email" required style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--accent)'} onBlur={e => e.target.style.borderColor = 'var(--line)'} />
            <textarea name="message" rows={5} placeholder="Message" required style={{ ...inputStyle, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = 'var(--accent)'} onBlur={e => e.target.style.borderColor = 'var(--line)'} />
            <button type="submit" className="btn-primary" data-cursor="Send" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>Send message</button>
            {status && <p style={{ color: 'var(--accent)', fontSize: '14px', margin: 0 }}>{status}</p>}
          </motion.form>
        </div>
      </div>

      <footer style={{ borderTop: '1px solid var(--line)', padding: '2rem var(--side-pad)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <span style={{ fontSize: '12px', color: 'var(--white-muted)' }}>© {new Date().getFullYear()} Meher Bhoyar</span>
        <span style={{ fontSize: '12px', color: 'var(--white-muted)' }}>Built with love.</span>
      </footer>
    </main>
  );
};

export default Contact;
