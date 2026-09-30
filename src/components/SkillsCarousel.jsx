import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

const CARDS = [
  {
    id: 'spring-boot',
    category: 'Microservices Core',
    color: '#60a5fa',
    title: 'The Ultimate Engine for Reactive Streams',
    desc: 'High-throughput reactive event streaming with Spring WebFlux, distributed Redis lock isolation, and non-blocking audit ledgers.',
    skills: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Redis Locks', 'WebFlux']
  },
  {
    id: 'credit-fair-ml',
    category: 'Neural Core',
    color: '#c084fc',
    title: 'Intelligence, beyond limits',
    desc: 'CreditFairML algorithmic fairness pipeline mitigating disparate impact and demographic bias in lending algorithms.',
    skills: ['Python 3', 'Scikit-learn', 'Pandas & NumPy', 'Hugging Face', 'Fairness ML']
  },
  {
    id: 'react-ui',
    category: 'Sensory UI',
    color: '#c8ff5c',
    title: 'Sensory UI & Reactive Dashboards',
    desc: 'High-performance frontend architecture orchestrating Server-Sent Events, 60fps micro-animations, and fluid state machines.',
    skills: ['React 18', 'TypeScript', 'JavaScript ES6', 'Tailwind CSS', 'HTML5 / CSS3']
  },
  {
    id: 'placement-ml',
    category: 'Predictive Engine',
    color: '#f5b662',
    title: 'Automated Placement Forecasting',
    desc: 'Ensemble Random Forest pipelines evaluating academic trends, competitive coding scores, and internship experience.',
    skills: ['Scikit-learn', 'NumPy', 'Pandas', 'Feature Eng', 'Random Forest']
  },
  {
    id: 'fastapi-gateway',
    category: 'Edge Gateway',
    color: '#2dd4bf',
    title: 'Sub-Millisecond Routing & Auth',
    desc: 'High-throughput asynchronous routing with JWT validation, request mediation, and machine learning anomaly scoring.',
    skills: ['FastAPI', 'JWT Auth', 'Async I/O', 'Postman', 'RESTful APIs']
  },
  {
    id: 'docker-cloud',
    category: 'Cloud Mesh',
    color: '#38bdf8',
    title: 'Zero-Downtime Microservice Mesh',
    desc: 'Containerized production deployment connecting backend microservices, asynchronous gateway, and PostgreSQL ledgers.',
    skills: ['Docker', 'Git & GitHub', 'VS Code', 'Render Deploy', 'CI/CD']
  }
];

const SkillsCarousel = () => {
  const [radius, setRadius] = useState(300);
  const dragX = useMotionValue(0);
  const rotationY = useTransform(dragX, [-1000, 1000], [360, -360]);
  
  useEffect(() => {
    const handleResize = () => {
      setRadius(window.innerWidth < 600 ? 200 : 350);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNext = () => {
    animate(dragX, dragX.get() - 200, { type: 'spring', stiffness: 100, damping: 20 });
  };

  const handlePrev = () => {
    animate(dragX, dragX.get() + 200, { type: 'spring', stiffness: 100, damping: 20 });
  };

  return (
    <section className="section" id="skills" style={{ overflow: 'hidden', padding: '10rem 0' }}>
      
      {/* Background Kinetic Text */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none', zIndex: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div animate={{ x: [0, -1000] }} transition={{ repeat: Infinity, ease: "linear", duration: 25 }} style={{ whiteSpace: 'nowrap', fontSize: '8vw', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'white' }}>
          "Problems are part of life, facing them is art of life" — Design that sells — Speed without compromise — 
        </motion.div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line-dark)', padding: '0.5rem 1rem', borderRadius: '100px', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--lime)' }}>✦</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--bg-white)' }}>Interactive 3D Cylinder • Scroll or Drag</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--bg-white)' }}>Design that sells without compromise.</h2>
        </div>

        {/* 3D Carousel Stage */}
        <div className="video-3d-stage" data-cursor="Drag">
          <motion.div 
            className="video-3d-ring"
            style={{ rotateY: rotationY }}
            drag="x"
            dragElastic={0.1}
            whileTap={{ cursor: 'grabbing' }}
          >
            {CARDS.map((card, idx) => {
              const angle = (idx / CARDS.length) * 360;
              return (
                <div 
                  key={card.id} 
                  className="video-3d-card"
                  style={{ 
                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  }}
                >
                  <div className="card-top-row">
                    <span className="card-category-pill" style={{ color: card.color, borderColor: card.color }}>{card.category}</span>
                    <span style={{ color: card.color }}>✦</span>
                  </div>
                  
                  <div className="card-center-graphic">
                    <h3 className="card-main-title">{card.title}</h3>
                    <p className="card-main-desc">{card.desc}</p>
                  </div>
                  
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ fontSize: '12px', color: 'var(--bg-white)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Core Tech Stack</span>
                      <span style={{ color: 'var(--soft)' }}>{card.skills.length} Skills</span>
                    </div>
                    <div className="card-tech-pills">
                      {card.skills.map((s, i) => (
                        <span key={i} className="card-tech-tag">{s}</span>
                      ))}
                    </div>
                    <button style={{ marginTop: '20px', width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line-dark)', color: 'var(--bg-white)', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.3s' }} data-cursor="Inspect">
                      Inspect Implementation ↗
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
          <button onClick={handlePrev} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--line-dark)', color: 'var(--bg-white)', cursor: 'pointer' }}>←</button>
          <button onClick={handleNext} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--line-dark)', color: 'var(--bg-white)', cursor: 'pointer' }}>→</button>
        </div>
      </div>
    </section>
  );
};

export default SkillsCarousel;
