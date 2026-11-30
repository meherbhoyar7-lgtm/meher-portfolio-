import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const FOCUS_AREAS = [
  {
    num: '01',
    title: 'Distributed Systems',
    desc: 'Reactive microservices with Spring Boot, asynchronous Python FastAPI gateways, and Node.js event pipelines.',
    stack: 'Java · Spring Boot · FastAPI · Node.js',
  },
  {
    num: '02',
    title: 'Ethical Machine Learning',
    desc: 'Fairness-aware predictive models for credit scoring, fraud detection, customer churn, and placement analytics.',
    stack: 'Python · Scikit-learn · Pandas · NumPy',
  },
  {
    num: '03',
    title: 'Interactive Web & 3D',
    desc: 'High-FPS React applications, real-time audit telemetry interfaces, and custom WebGL / GLSL shader experiences.',
    stack: 'React · Three.js · GLSL · Framer Motion',
  },
];

const HIGHLIGHTS = [
  { value: '9.73', label: 'CGPA · KL University' },
  { value: 'SIH', label: '2025 & 2026 Cleared' },
  { value: 'Google', label: 'Student Ambassador' },
  { value: 'IIT-B', label: 'E-Cell Ambassador' },
];

const CinematicAbout = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [hoveredRow, setHoveredRow] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 860 : false
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 860);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section
      ref={sectionRef}
      id={isMobile ? 'about' : 'pillars'}
      className="cinematic-section"
      style={{ background: 'var(--black)', paddingTop: isMobile ? 'var(--section-pad)' : '3rem' }}
    >
      <div className="section-container">
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ marginBottom: '3.5rem' }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-bright)', marginBottom: '1rem' }}>
              01 — Identity
            </div>
            <h2 className="display-lg" style={{ marginBottom: '1.25rem' }}>
              Driven by curiosity. <span style={{ color: 'var(--white-muted)' }}>Built for scale.</span>
            </h2>
            <p style={{ color: 'var(--white-soft)', fontSize: '0.98rem', lineHeight: 1.75, marginBottom: '1rem' }}>
              Maintaining a <strong style={{ color: 'var(--white)' }}>9.73 CGPA</strong> in B.Tech CSE (Honors) at KL University, uniting reactive systems engineering and fair ML with leadership as a Google Student Ambassador and IIT Bombay E-Cell Campus Ambassador.
            </p>
            <p style={{ color: 'var(--white-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
              "Difficulties are part of life, facing them is the art of life."
            </p>
          </motion.div>
        )}

        {/* Editorial Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--white-muted)' }}>
            Architectural Disciplines
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
            01 — 03
          </span>
        </div>

        {/* Hairline Architectural Ledger Rows (Zero Rounded Card Boxes) */}
        <div style={{ borderTop: '1px solid var(--line)', marginBottom: '4.5rem' }}>
          {FOCUS_AREAS.map((area, i) => {
            const isHovered = hoveredRow === area.num;
            return (
              <motion.div
                key={area.num}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredRow(area.num)}
                onMouseLeave={() => setHoveredRow(null)}
                data-cursor="Explore"
                style={{
                  borderBottom: '1px solid var(--line)',
                  padding: 'clamp(1.5rem, 3vw, 2.4rem) 0',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(48px, 80px) minmax(200px, 1fr) minmax(240px, 1.4fr)',
                  gap: '1.5rem',
                  alignItems: 'baseline',
                  background: isHovered ? 'linear-gradient(90deg, rgba(124,108,246,0.06), transparent 75%)' : 'transparent',
                  paddingLeft: isHovered ? '1rem' : '0',
                  transition: 'all 0.35s var(--ease-out-expo)',
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  color: isHovered ? 'var(--accent-bright)' : 'var(--white-muted)',
                  transition: 'color 0.3s',
                }}>
                  {area.num}
                </span>

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                  color: 'var(--white)',
                  fontWeight: 700,
                }}>
                  {area.title}
                </h3>

                <div>
                  <p style={{ color: 'var(--white-soft)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '0.5rem' }}>
                    {area.desc}
                  </p>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)', letterSpacing: '0.04em' }}>
                    {area.stack}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Typographic Metrics Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '2rem',
          paddingTop: '1rem',
        }}>
          {HIGHLIGHTS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 + i * 0.06 }}
              style={{ borderLeft: '1px solid var(--line)', paddingLeft: '1.25rem' }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                color: 'var(--white)',
                lineHeight: 1,
                marginBottom: '6px',
              }}>
                {item.value}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--white-muted)',
              }}>
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CinematicAbout;
