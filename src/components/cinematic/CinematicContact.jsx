import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';

const CinematicContact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [status, setStatus] = useState('');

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
      setStatus('Opening your email client to contact meherbhoyar7@gmail.com…');
      form.reset();
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setStatus("Sent — thank you! I'll get back to you soon.");
        form.reset();
      } else {
        setStatus('Something went wrong. Please email me directly at meherbhoyar7@gmail.com.');
      }
    } catch {
      setStatus('Something went wrong. Please email me directly at meherbhoyar7@gmail.com.');
    }
  };

  // Minimalist underline-only editorial inputs (zero boxy form card!)
  const inputStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid var(--line-hover)',
    padding: '16px 0',
    color: 'var(--white)',
    fontFamily: 'var(--font-sans)',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.3s',
  };

  return (
    <section
      ref={ref}
      className="cinematic-section"
      id="contact"
      style={{
        background: 'var(--black)',
        position: 'relative',
        overflow: 'hidden',
        paddingBottom: 0,
      }}
    >
      <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '4rem 5rem',
          alignItems: 'start',
        }}>
          {/* Left Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-badge">
              <span className="dot" />
              07 · Closing Scene
            </span>
            <h2 className="display-lg" style={{ marginBottom: '1.5rem' }}>
              Let's build something{' '}
              <span className="text-gradient">memorable.</span>
            </h2>
            <p style={{
              color: 'var(--white-soft)',
              fontSize: '1.02rem',
              lineHeight: 1.75,
              maxWidth: '420px',
              marginBottom: '2.25rem',
            }}>
              Open to software engineering internships, machine learning research collaborations, and ambitious builds.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '2.5rem' }}>
              <MagneticButton strength={0.2}>
                <a
                  href="/Meher_Bhoyar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  data-cursor="PDF"
                >
                  Download Resume ↓
                </a>
              </MagneticButton>
              <MagneticButton strength={0.2}>
                <Link to="/resume" className="btn-ghost" data-cursor="Read">
                  View Resume ↗
                </Link>
              </MagneticButton>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'meherbhoyar7@gmail.com', href: 'mailto:meherbhoyar7@gmail.com' },
                { label: 'github.com/meherbhoyar7-lgtm', href: 'https://github.com/meherbhoyar7-lgtm' },
                { label: 'linkedin.com/in/meher-bhoyar', href: 'https://www.linkedin.com/in/meher-bhoyar-0947b0240/' },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  data-cursor="Open"
                  whileHover={{ x: 6 }}
                  style={{
                    color: 'var(--white-soft)',
                    textDecoration: 'none',
                    fontSize: '0.94rem',
                    fontFamily: 'var(--font-mono)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: 'fit-content',
                  }}
                >
                  <span style={{ color: 'var(--accent-bright)' }}>→</span>
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Unboxed Editorial Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingTop: '0.5rem' }}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderBottomColor = 'var(--accent-bright)')}
              onBlur={(e) => (e.target.style.borderBottomColor = 'var(--line-hover)')}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderBottomColor = 'var(--accent-bright)')}
              onBlur={(e) => (e.target.style.borderBottomColor = 'var(--line-hover)')}
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Tell me about the project or opportunity…"
              required
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={(e) => (e.target.style.borderBottomColor = 'var(--accent-bright)')}
              onBlur={(e) => (e.target.style.borderBottomColor = 'var(--line-hover)')}
            />

            <div style={{ marginTop: '0.75rem' }}>
              <MagneticButton strength={0.22}>
                <button type="submit" className="btn-primary" data-cursor="Send">
                  Send Message ↗
                </button>
              </MagneticButton>
            </div>

            {status && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ color: 'var(--accent-bright)', fontSize: '14px', margin: 0 }}
              >
                {status}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        marginTop: 'var(--section-pad)',
        borderTop: '1px solid var(--line)',
        padding: '2rem 0',
      }}>
        <div
          className="section-container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--white-muted)' }}>
            © {new Date().getFullYear()} Meher Bhoyar · KL University
          </span>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-cursor="Top"
            style={{
              background: 'none',
              border: '1px solid var(--line)',
              borderRadius: '100px',
              padding: '6px 14px',
              color: 'var(--white-soft)',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              cursor: 'pointer',
              transition: 'border-color 0.3s, color 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--white)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.color = 'var(--white-soft)'; }}
          >
            Back to Top ↑
          </button>
        </div>
      </footer>
    </section>
  );
};

export default CinematicContact;
