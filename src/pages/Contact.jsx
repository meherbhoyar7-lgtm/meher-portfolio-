import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const Contact = () => {
  const [status, setStatus] = useState('');

  // Scroll to top on mount since it's a new route
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending…');
    
    const form = e.target;
    const formData = new FormData(form);
    const formId = import.meta.env.VITE_FORMSPREE_ID;
    
    if (!formId || formId === 'YOUR_FORM_ID') {
      // Graceful fallback when Formspree endpoint is not yet configured
      const name = formData.get('name') || '';
      const email = formData.get('email') || '';
      const message = formData.get('message') || '';
      const mailtoUrl = `mailto:meherbhoyar7@gmail.com?subject=${encodeURIComponent(`Portfolio Message from ${name}`)}&body=${encodeURIComponent(`Sender Email: ${email}\n\nMessage:\n${message}`)}`;
      window.location.href = mailtoUrl;
      setStatus("Opening your email client to send message to meherbhoyar7@gmail.com! (Configure VITE_FORMSPREE_ID for direct submissions)");
      form.reset();
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus("Sent — thanks! I'll get back to you soon.");
        form.reset();
      } else {
        setStatus("Oops! There was a problem submitting your form. You can also email me directly at meherbhoyar7@gmail.com.");
      }
    } catch {
      setStatus("Oops! There was a problem submitting your form. You can also email me directly at meherbhoyar7@gmail.com.");
    }
  };

  return (
    <PageWrapper>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingTop: '100px', position: 'relative', overflow: 'hidden' }}>
        
        {/* Dynamic Background Elements */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <motion.div className="orb" style={{ width: '600px', height: '600px', background: 'var(--magenta)', top: '-20%', left: '-10%' }} animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ repeat: Infinity, duration: 12 }} />
          <motion.div className="orb" style={{ width: '800px', height: '800px', background: 'var(--cyan)', bottom: '-30%', right: '-20%' }} animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ repeat: Infinity, duration: 15 }} />
        </div>

        <section className="section" id="contact" style={{ flex: 1, padding: '6rem 6vw', display: 'flex', alignItems: 'center', zIndex: 1, position: 'relative' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', width: '100%' }}>
            
            <motion.div
              initial={{ opacity: 0, x: -80, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: 'spring', bounce: 0.3 }}
            >
              <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--soft)', textDecoration: 'none', marginBottom: '2rem', fontSize: '0.9rem' }} data-cursor="View">
                <span>← Back to Home</span>
              </Link>
              
              <h2 style={{ fontSize: 'clamp(32px, 4vw, 56px)', marginBottom: '18px', color: 'var(--bg-white)', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                Let's <span className="text-gradient">Talk.</span>
              </h2>
              <p style={{ color: 'var(--soft)', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '46ch', marginBottom: '32px' }}>
                Got a project, an internship lead, or just want to say hi — my inbox is always open. Let's build something incredible.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                <motion.a whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0,240,255,0.3)' }} href="mailto:meherbhoyar7@gmail.com" data-cursor="Email" style={{ padding: '12px 24px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '14px', color: 'var(--bg-white)', textDecoration: 'none', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>meherbhoyar7@gmail.com</motion.a>
                <motion.a whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(176,92,255,0.3)' }} href="https://github.com/meherbhoyar7-lgtm" target="_blank" rel="noopener noreferrer" data-cursor="View" style={{ padding: '12px 24px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '14px', color: 'var(--bg-white)', textDecoration: 'none', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>GitHub</motion.a>
                <motion.a whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,42,133,0.3)' }} href="https://www.linkedin.com/in/meher-bhoyar-0947b0240/" target="_blank" rel="noopener noreferrer" data-cursor="View" style={{ padding: '12px 24px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '14px', color: 'var(--bg-white)', textDecoration: 'none', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>LinkedIn</motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 80 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, type: 'spring', bounce: 0.3 }}
            >
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(255,255,255,0.02)', padding: '2.5rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                <input type="text" name="name" placeholder="Name" required style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px 20px', color: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', transition: 'border 0.3s', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--cyan)'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                <input type="email" name="email" placeholder="Email" required style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px 20px', color: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', transition: 'border 0.3s', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--magenta)'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                <textarea name="message" rows="5" placeholder="Message" required style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px 20px', color: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', resize: 'vertical', transition: 'border 0.3s', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--violet)'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}></textarea>
                
                <motion.button whileHover={{ scale: 1.02, boxShadow: '0 10px 20px rgba(0,240,255,0.3)' }} whileTap={{ scale: 0.98 }} type="submit" data-cursor="Send" style={{ alignSelf: 'flex-start', background: 'var(--bg-white)', color: 'var(--bg-black)', border: 'none', fontWeight: 700, fontSize: '15px', padding: '14px 32px', borderRadius: '100px', cursor: 'pointer', marginTop: '12px' }}>
                  Send message
                </motion.button>
                {status && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ color: 'var(--cyan)', fontSize: '14px', marginTop: '12px', fontWeight: 500 }}>{status}</motion.p>}
              </form>
            </motion.div>
          </div>
        </section>

        <footer style={{ background: 'var(--bg-black-2)', borderTop: '1px solid var(--line-dark)', padding: '40px 6vw', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <p style={{ margin: 0, fontSize: '13px', color: 'rgba(245,244,239,0.4)' }}>© 2026 Meher Bhoyar — "Difficulties are part of life, facing them is art of life."</p>
          <p style={{ margin: 0, fontSize: '13px', color: 'rgba(245,244,239,0.4)' }}>Built with a bit too much love.</p>
        </footer>
      </div>
    </PageWrapper>
  );
};

export default Contact;
