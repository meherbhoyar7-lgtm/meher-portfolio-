import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import MagneticButton from '../components/cinematic/MagneticButton';

const ResumePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageWrapper>
      <div style={{
        minHeight: '100vh',
        paddingTop: '110px',
        paddingBottom: '80px',
        background: 'var(--black)',
        position: 'relative',
      }}>
        <div className="section-container" style={{ maxWidth: '940px' }}>
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '14px',
              marginBottom: '2rem',
            }}
          >
            <Link
              to="/"
              data-cursor="Back"
              style={{ color: 'var(--white-soft)', textDecoration: 'none', fontSize: '14px' }}
            >
              ← Back to Portfolio
            </Link>

            <MagneticButton strength={0.2}>
              <a
                href="/Meher_Bhoyar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Meher_Bhoyar_Resume.pdf"
                className="btn-primary"
                data-cursor="PDF"
              >
                ↓ Download PDF
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            id="resume-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'var(--black-2)',
              border: '1px solid var(--line)',
              borderRadius: '24px',
              padding: 'clamp(24px, 5vw, 56px)',
            }}
          >
            {/* Header */}
            <div style={{ textAlign: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '2rem', marginBottom: '2.5rem' }}>
              <h1 className="display-lg" style={{ color: 'var(--white)', marginBottom: '0.75rem' }}>
                MEHER BHOYAR
              </h1>
              <p style={{
                color: 'var(--accent-bright)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}>
                <span>Vijayawada, India</span>
                <span>·</span>
                <a href="https://github.com/meherbhoyar7-lgtm" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                  github.com/meherbhoyar7-lgtm
                </a>
                <span>·</span>
                <a href="https://www.linkedin.com/in/meher-bhoyar-0947b0240/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                  linkedin.com/in/meher-bhoyar
                </a>
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              <section>
                <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-bright)', marginBottom: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Summary
                </h2>
                <p style={{ color: 'var(--white-soft)', lineHeight: 1.75, fontSize: '1rem' }}>
                  Aspiring Investment Banker and Software Engineering student maintaining a 9.73 CGPA with a robust foundation in machine learning, full-stack web development, and algorithmic problem solving. Combines technical execution using modern frameworks (React, Vite, Python) with proven leadership abilities—ranging from serving as High School Head of Student Council to current roles as Google and IIT Bombay Campus Ambassador. Recognized for competitive technical aptitude with consecutive internal round clearances at the Smart India Hackathon (SIH).
                </p>
              </section>

              <section>
                <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-bright)', marginBottom: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Education
                </h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--white)' }}>KL University</h3>
                  <span style={{ color: 'var(--white-muted)', fontSize: '0.9rem' }}>Vijayawada, India</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                  <p style={{ color: 'var(--white-soft)', fontStyle: 'italic' }}>
                    B.Tech in Computer Science and Engineering (Honors in Experiential Learning)
                  </p>
                  <span style={{ color: 'var(--accent-bright)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>CGPA: 9.73</span>
                </div>
              </section>

              <section>
                <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-bright)', marginBottom: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Skills
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem', color: 'var(--white-soft)', fontSize: '0.98rem' }}>
                  <li><strong style={{ color: 'var(--white)' }}>Languages:</strong> Java, Python, C++, JavaScript, HTML, CSS, SQL</li>
                  <li><strong style={{ color: 'var(--white)' }}>Frameworks & Tools:</strong> React, Vite, Tailwind CSS, Lucide-React, Git</li>
                  <li><strong style={{ color: 'var(--white)' }}>Core Competencies:</strong> Machine Learning, Full-Stack Development, Data Structures & Algorithms</li>
                </ul>
              </section>

              <section>
                <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-bright)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Experience & Leadership
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                  {[
                    { role: 'Campus Ambassador', comp: 'E-Cell, IIT Bombay', date: 'Jun 2026 – Present', desc: 'Promoting emerging tech tools and fostering a culture of entrepreneurship and innovation among university students.' },
                    { role: 'Google Student Ambassador', comp: 'Google', date: 'Apr 2026 – Present', desc: 'Selected to promote artificial intelligence tools and lead technical initiatives across the university campus.' },
                    { role: 'Active Member', comp: 'MyBharat (Govt. of India)', date: 'Present', desc: 'Engaging in national youth development initiatives, civic engagement, and community building.' },
                    { role: 'Head of Student Council', comp: 'High School', date: '10th Grade', desc: 'Led the entire student body, organizing school-wide events and effectively representing student interests to administration.' },
                  ].map((exp) => (
                    <div key={exp.role}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                        <h3 style={{ fontSize: '1.08rem', color: 'var(--white)' }}>
                          {exp.role} <span style={{ color: 'var(--white-muted)', fontWeight: 500 }}>| {exp.comp}</span>
                        </h3>
                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--white-muted)', fontSize: '0.85rem' }}>{exp.date}</span>
                      </div>
                      <p style={{ color: 'var(--white-soft)', fontSize: '0.96rem', marginTop: '4px', lineHeight: 1.65 }}>• {exp.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-bright)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Projects
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                  {[
                    { title: 'Placement Prediction', tech: 'Machine Learning, Python', desc: 'Engineered a predictive machine learning model designed to analyze student data and forecast placement outcomes accurately.' },
                    { title: 'Credit Fair', tech: 'Full-Stack Development', desc: 'Developed a comprehensive financial application integrating backend logic and frontend interfaces for managing credit scenarios.' },
                    { title: 'Real-Time Analytics Dashboard Simulator', tech: 'React, Tailwind CSS, Vite', desc: 'Architected a modular, performance-optimized dashboard layout to visualize live data streams and metrics.' },
                    { title: "Interactive Internship Portal & Meher's library", tech: 'Full-Stack, SQL, Java', desc: 'Built independent applications featuring secure user authentication (login/registration), complex data filtering systems, and structured resource management.' },
                  ].map((proj) => (
                    <div key={proj.title}>
                      <h3 style={{ fontSize: '1.08rem', color: 'var(--white)' }}>
                        {proj.title} <span style={{ color: 'var(--accent-bright)', fontWeight: 500 }}>| {proj.tech}</span>
                      </h3>
                      <p style={{ color: 'var(--white-soft)', fontSize: '0.96rem', marginTop: '4px', lineHeight: 1.65 }}>• {proj.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ResumePage;
