import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const HACKATHONS = [
  {
    num: '01',
    title: 'Smart India Hackathon 2026 & 2025',
    tag: 'National Hackathon',
    desc: 'Cleared internal campus rounds consecutively; currently advancing in the 2026 cycle.',
  },
  {
    num: '02',
    title: 'Google Solution Challenge 2026',
    tag: 'Global Prototype',
    desc: 'Developed and submitted a full-stack technical prototype addressing real-world problems.',
  },
  {
    num: '03',
    title: 'Zerone Coding Club',
    tag: 'Competitive Coding',
    desc: 'Active participant in competitive programming and collaborative software development.',
  },
];

const CERTIFICATIONS = [
  'KLGLUG Agentic AI Bootcamp (Feb 2026)',
  'Techfest AI Workshop, IIT Bombay (Dec 2025)',
  'Professional technical certifications in full-stack development, data structures, and programming',
];

const CinematicAchievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="cinematic-section"
      id="achievements"
      style={{ background: 'var(--black)' }}
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span className="section-badge">
            <span className="dot" />
            05 · Recognition
          </span>
          <h2 className="display-lg">
            Hackathons & <span className="text-gradient">Milestones.</span>
          </h2>
        </motion.div>

        {/* Editorial Headline Milestones (Unboxed) */}
        <div style={{ borderTop: '1px solid var(--line)', marginBottom: '4rem' }}>
          {HACKATHONS.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderBottom: '1px solid var(--line)',
                padding: 'clamp(1.75rem, 3.5vw, 2.75rem) 0',
                display: 'grid',
                gridTemplateColumns: 'minmax(120px, 0.35fr) minmax(260px, 1fr) minmax(240px, 0.85fr)',
                gap: '1.5rem 2.5rem',
                alignItems: 'baseline',
              }}
              className="projects-split-grid"
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-bright)' }}>
                {item.num} · {item.tag}
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 2.8vw, 2.1rem)', color: 'var(--white)', lineHeight: 1.15 }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--white-soft)', fontSize: '0.96rem', lineHeight: 1.7, margin: 0 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Minimalist Two-Column Certifications Ledger */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(220px, 0.7fr) 1.3fr',
          gap: '2.5rem',
          alignItems: 'start',
        }}
          className="projects-split-grid"
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--white-muted)' }}>
            Technical Certifications & Workshops
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, x: -14 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '14px',
                  paddingBottom: '0.9rem',
                  borderBottom: '1px solid var(--line)',
                  color: 'var(--white-soft)',
                  fontSize: '0.98rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
                  0{i + 1}
                </span>
                <span>{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicAchievements;
