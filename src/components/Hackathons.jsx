import React from 'react';
import { motion } from 'framer-motion';

const HACKATHONS = [
  {
    title: "Smart India Hackathon (SIH) 2026 & 2025",
    desc: "Cleared internal campus rounds consecutively; currently advancing in the 2026 cycle.",
    color: "var(--cyan)"
  },
  {
    title: "Google Solution Challenge 2026",
    desc: "Developed and submitted a full-stack technical prototype addressing real-world problems.",
    color: "var(--magenta)"
  },
  {
    title: "Zerone Coding Club",
    desc: "Active participant in competitive programming and collaborative software development.",
    color: "var(--violet)"
  }
];

const CERTIFICATIONS = [
  "KLGLUG Agentic AI Bootcamp (Feb 2026)",
  "Techfest AI Workshop, IIT Bombay (Dec 2025)",
  "Holds numerous other professional technical certifications in development, data structures, and programming."
];

const Hackathons = () => {
  return (
    <section className="section" id="achievements" style={{ padding: '6rem 6vw', background: 'var(--bg-black)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line-dark)', padding: '0.5rem 1rem', borderRadius: '100px', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--cyan)' }}>✦</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--bg-white)', letterSpacing: '0.02em', textTransform: 'uppercase' }}>Achievements</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: '1rem', color: 'var(--bg-white)', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
            Hackathons & <span className="text-gradient">Certifications.</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          {HACKATHONS.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -50, skewX: 10 }}
              whileInView={{ opacity: 1, x: 0, skewX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, type: 'spring' }}
              whileHover={{ y: -10, boxShadow: `0 20px 40px ${item.color}33`, borderColor: item.color, skewX: -2 }}
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', padding: '2rem', borderRadius: '20px', backdropFilter: 'blur(10px)', transition: 'border-color 0.3s' }}
              data-cursor="View"
            >
              <h3 style={{ fontSize: '1.3rem', color: 'var(--bg-white)', fontFamily: 'var(--font-display)', marginBottom: '1rem', lineHeight: 1.3 }}>{item.title}</h3>
              <p style={{ color: 'var(--soft)', fontSize: '1rem', lineHeight: 1.6 }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '3rem', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ position: 'absolute', top: '-50%', left: '-10%', width: '300px', height: '300px', background: 'var(--magenta)', filter: 'blur(100px)', opacity: 0.1, borderRadius: '50%' }}></div>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--bg-white)', fontFamily: 'var(--font-display)', marginBottom: '2rem' }}>Certifications</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {CERTIFICATIONS.map((cert, i) => (
              <motion.li 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--soft)', fontSize: '1.1rem' }}
              >
                <span style={{ color: 'var(--lime)', fontSize: '1.2rem' }}>✓</span>
                <span>{cert}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Hackathons;
