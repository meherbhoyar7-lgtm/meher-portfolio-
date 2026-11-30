import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const EXPERIENCE = [
  {
    num: '01',
    role: 'Campus Ambassador',
    company: 'E-Cell, IIT Bombay',
    date: 'Jun 2026 — Present',
    desc: 'Promoting emerging tech tools and fostering a culture of entrepreneurship and innovation among university students.',
  },
  {
    num: '02',
    role: 'Google Student Ambassador',
    company: 'Google',
    date: 'Apr 2026 — Present',
    desc: 'Selected to promote artificial intelligence tools and lead technical initiatives across the university campus.',
  },
  {
    num: '03',
    role: 'Active Member',
    company: 'MyBharat (Govt. of India)',
    date: 'Present',
    desc: 'Engaging in national youth development initiatives, civic engagement, and community building.',
  },
  {
    num: '04',
    role: 'Head of Student Council',
    company: 'High School',
    date: '10th Grade',
    desc: 'Led the entire student body, organizing school-wide events and effectively representing student interests to administration.',
  },
];

const CinematicExperience = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      className="cinematic-section"
      id="experience"
      style={{ background: 'var(--black-2)' }}
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}
        >
          <div>
            <span className="section-badge">
              <span className="dot" />
              02 · Leadership
            </span>
            <h2 className="display-lg">
              Experience & <span className="text-gradient">Impact.</span>
            </h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--white-muted)' }}>
            {EXPERIENCE[activeIndex].num} / 0{EXPERIENCE.length}
          </span>
        </motion.div>

        <div ref={containerRef} style={{ position: 'relative', paddingLeft: 'clamp(28px, 4vw, 52px)' }}>
          {/* Static hairline spine */}
          <div style={{ position: 'absolute', left: '6px', top: 0, bottom: 0, width: '1px', background: 'var(--line)' }} />
          {/* Scroll-illuminated hairline spine */}
          <motion.div style={{
            position: 'absolute',
            left: '6px',
            top: 0,
            width: '1px',
            height: prefersReduced ? '100%' : lineHeight,
            background: 'linear-gradient(to bottom, var(--accent-bright), var(--accent-blue))',
            transformOrigin: 'top',
          }} />

          <div style={{ borderTop: '1px solid var(--line)' }}>
            {EXPERIENCE.map((exp, i) => {
              const isActive = activeIndex === i;
              return (
                <motion.div
                  key={exp.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  onViewportEnter={() => setActiveIndex(i)}
                  viewport={{ once: false, margin: '-35% 0px -35% 0px' }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setActiveIndex(i)}
                  data-cursor="Timeline"
                  style={{
                    position: 'relative',
                    borderBottom: '1px solid var(--line)',
                    padding: 'clamp(1.75rem, 3.2vw, 2.5rem) 0',
                    background: isActive ? 'linear-gradient(90deg, rgba(124,108,246,0.05), transparent 70%)' : 'transparent',
                    paddingLeft: isActive ? '1rem' : '0',
                    transition: 'background 0.35s, padding-left 0.35s',
                  }}
                >
                  {/* Spine Node */}
                  <div style={{
                    position: 'absolute',
                    left: 'calc(-1 * clamp(28px, 4vw, 52px) + 1px)',
                    top: '2.4rem',
                    width: '11px',
                    height: '11px',
                    borderRadius: '50%',
                    background: isActive ? 'var(--accent-bright)' : 'var(--black-2)',
                    border: `1.5px solid ${isActive ? 'var(--accent-bright)' : 'rgba(255,255,255,0.25)'}`,
                    boxShadow: isActive ? '0 0 14px var(--accent-glow)' : 'none',
                    transition: 'all 0.3s',
                  }} />

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(200px, 1fr) minmax(240px, 1.3fr) auto',
                    gap: '1.25rem 2rem',
                    alignItems: 'baseline',
                  }}
                    className="projects-split-grid"
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: isActive ? 'var(--accent-bright)' : 'var(--white-muted)', marginBottom: '6px' }}>
                        {exp.num} · {exp.company}
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.2rem, 2.2vw, 1.55rem)', color: 'var(--white)' }}>
                        {exp.role}
                      </h3>
                    </div>

                    <p style={{ color: 'var(--white-soft)', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
                      {exp.desc}
                    </p>

                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--white-muted)', whiteSpace: 'nowrap' }}>
                      {exp.date}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicExperience;
