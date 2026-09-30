import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const ResumePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageWrapper>
      <div style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px', display: 'flex', justifyContent: 'center' }}>
      
      {/* Background Orbs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <motion.div className="orb" style={{ width: '800px', height: '800px', background: 'var(--violet)', top: '-20%', right: '-10%' }} animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }} transition={{ repeat: Infinity, duration: 15 }} />
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <Link to="/" data-cursor="Back" style={{ color: 'var(--soft)', textDecoration: 'none', borderBottom: '1px solid transparent', transition: 'all 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--cyan)'} onMouseOut={(e) => e.target.style.color = 'var(--soft)'}>
            ← Back to Home
          </Link>
          <a href="/Meher_Bhoyar_Resume.pdf" target="_blank" rel="noopener noreferrer" download="Meher_Bhoyar_Resume.pdf" data-cursor="Download" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px', color: 'var(--bg-white)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => { e.target.style.background = 'rgba(255,255,255,0.1)'; e.target.style.borderColor = 'var(--lime)'; }} onMouseOut={(e) => { e.target.style.background = 'rgba(255,255,255,0.05)'; e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}>
            <span style={{ color: 'var(--lime)' }}>↓</span> Download PDF
          </a>
        </motion.div>

        <motion.div 
          id="resume-content"
          initial={{ opacity: 0, y: 40 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, type: 'spring' }}
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '4rem', backdropFilter: 'blur(20px)', boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '2rem', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '3rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem', color: 'var(--bg-white)', fontWeight: 800 }}>MEHER BHOYAR</h1>
            <p style={{ color: 'var(--cyan)', fontSize: '1.05rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span>Vijayawada, India</span>
              <span>•</span>
              <a href="https://github.com/meherbhoyar7-lgtm" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>github.com/meherbhoyar7-lgtm</a>
              <span>•</span>
              <a href="https://www.linkedin.com/in/meher-bhoyar-0947b0240/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>linkedin.com/in/meher-bhoyar</a>
            </p>
          </div>

          {/* Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            
            <section>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--magenta)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Summary</h2>
              <p style={{ color: 'var(--soft)', lineHeight: 1.7, fontSize: '1.05rem' }}>
                Aspiring Investment Banker and Software Engineering student maintaining a 9.73 CGPA with a robust foundation in machine learning, full-stack web development, and algorithmic problem solving. Combines technical execution using modern frameworks (React, Vite, Python) with proven leadership abilities—ranging from serving as High School Head of Student Council to current roles as Google and IIT Bombay Campus Ambassador. Recognized for competitive technical aptitude with consecutive internal round clearances at the Smart India Hackathon (SIH).
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--magenta)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Education</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--bg-white)' }}>KL University</h3>
                <span style={{ color: 'var(--soft)' }}>Vijayawada, India</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', marginTop: '4px' }}>
                <p style={{ color: 'var(--cyan)', fontStyle: 'italic' }}>B.Tech in Computer Science and Engineering (Honors in Experiential Learning)</p>
                <span style={{ color: 'var(--lime)', fontWeight: 700 }}>CGPA: 9.73</span>
              </div>
            </section>

            <section>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--magenta)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Skills</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--soft)', fontSize: '1.05rem' }}>
                <li><strong style={{ color: 'var(--bg-white)' }}>Languages:</strong> Java, Python, C++, JavaScript, HTML, CSS, SQL</li>
                <li><strong style={{ color: 'var(--bg-white)' }}>Frameworks & Tools:</strong> React, Vite, Tailwind CSS, Lucide-React, Git</li>
                <li><strong style={{ color: 'var(--bg-white)' }}>Core Competencies:</strong> Machine Learning, Full-Stack Development, Data Structures & Algorithms</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--magenta)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Experience & Leadership</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { role: "Campus Ambassador", comp: "E-Cell, IIT Bombay", date: "Jun 2026 – Present", desc: "Promoting emerging tech tools and fostering a culture of entrepreneurship and innovation among university students." },
                  { role: "Google Student Ambassador", comp: "Google", date: "Apr 2026 – Present", desc: "Selected to promote artificial intelligence tools and lead technical initiatives across the university campus." },
                  { role: "Active Member", comp: "MyBharat (Govt. of India)", date: "Present", desc: "Engaging in national youth development initiatives, civic engagement, and community building." },
                  { role: "Head of Student Council", comp: "High School", date: "10th Grade", desc: "Led the entire student body, organizing school-wide events and effectively representing student interests to administration." }
                ].map((exp, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.1rem', color: 'var(--bg-white)' }}>{exp.role} <span style={{ color: 'var(--soft)' }}>| {exp.comp}</span></h3>
                      <span style={{ color: 'var(--soft)', fontSize: '0.9rem' }}>{exp.date}</span>
                    </div>
                    <p style={{ color: 'var(--soft)', fontSize: '1rem', marginTop: '4px', lineHeight: 1.6 }}>• {exp.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--magenta)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Projects</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { title: "Placement Prediction", tech: "Machine Learning, Python", desc: "Engineered a predictive machine learning model designed to analyze student data and forecast placement outcomes accurately." },
                  { title: "Credit Fair", tech: "Full-Stack Development", desc: "Developed a comprehensive financial application integrating backend logic and frontend interfaces for managing credit scenarios." },
                  { title: "Real-Time Analytics Dashboard Simulator", tech: "React, Tailwind CSS, Vite", desc: "Architected a modular, performance-optimized dashboard layout to visualize live data streams and metrics." },
                  { title: "Interactive Internship Portal & Meher's library", tech: "Full-Stack, SQL, Java", desc: "Built independent applications featuring secure user authentication (login/registration), complex data filtering systems, and structured resource management." }
                ].map((proj, i) => (
                  <div key={i}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--bg-white)' }}>{proj.title} <span style={{ color: 'var(--cyan)' }}>| {proj.tech}</span></h3>
                    <p style={{ color: 'var(--soft)', fontSize: '1rem', marginTop: '4px', lineHeight: 1.6 }}>• {proj.desc}</p>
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
