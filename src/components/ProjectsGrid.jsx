import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const PROJECTS = [
  {
    id: 1,
    title: 'Real-Time Analytics & Audit Trail Dashboard',
    desc: 'A microservice system for tracking activity as it happens — a React frontend, Spring Boot core services, a Python gateway, and a Node.js layer working together.',
    tags: ['React', 'Spring Boot', 'Python', 'Node.js'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    color1: 'rgba(139,92,246,0.55)',
    color2: 'rgba(200,255,92,0.25)'
  },
  {
    id: 2,
    title: 'CreditFairML',
    desc: 'A machine learning project exploring fairness in credit-approval predictions — built to catch bias before it reaches a real decision.',
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    color1: 'rgba(125,211,252,0.5)',
    color2: '#0c0c10'
  },
  {
    id: 3,
    title: 'Placement Prediction',
    desc: 'A predictive model estimating campus placement outcomes from academic and skill data — built to see how far the numbers can actually take you.',
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    color1: 'rgba(245,182,98,0.5)',
    color2: '#0c0c10'
  },
  {
    id: 4,
    title: 'Spotify Clone',
    desc: 'A close recreation of Spotify\'s web player — playlists, playback controls, and all — built to master real-world UI and state management.',
    tags: ['React', 'Node.js', 'CSS'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    color1: 'rgba(200,255,92,0.45)',
    color2: 'rgba(139,92,246,0.3)'
  },
  {
    id: 5,
    title: 'Fraud & Churn Prediction',
    desc: 'Two classic hard problems in one project — flagging fraudulent transactions and predicting customer churn before it happens.',
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    color1: 'rgba(139,92,246,0.35)',
    color2: 'rgba(125,211,252,0.35)'
  }
];

const ALL_TAGS = ['All', ...new Set(PROJECTS.flatMap(p => p.tags))];

const ProjectsGrid = () => {
  const carouselRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [activeTag, setActiveTag] = useState('All');
  const { t } = useTranslation();

  const filteredProjects = activeTag === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.tags.includes(activeTag));

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, [filteredProjects]); // Recalculate when projects change

  return (
    <section className="section" id="work" style={{ padding: '8rem 0', overflow: 'hidden' }}>
      <motion.div 
        style={{ padding: '0 6vw', maxWidth: '1200px', margin: '0 auto 2rem auto' }}
        initial={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: '1rem' }}>{t('proj.title', 'A few things I\'s built')}</h2>
        <p style={{ color: 'var(--soft)', fontSize: '1.1rem' }}>{t('proj.desc', 'Drag, or scroll with your mouse wheel — this row moves sideways.')}</p>
        
        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              data-cursor="Click"
              style={{
                background: activeTag === tag ? 'var(--bg-white)' : 'transparent',
                color: activeTag === tag ? 'var(--bg-black)' : 'var(--soft)',
                border: `1px solid ${activeTag === tag ? 'var(--bg-white)' : 'var(--line-dark)'}`,
                padding: '8px 16px',
                borderRadius: '100px',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                fontWeight: 600,
                transition: 'all 0.3s'
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div ref={carouselRef} style={{ cursor: 'grab', overflow: 'hidden' }} whileTap={{ cursor: 'grabbing' }}>
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 0, left: -width - 100 }} 
          style={{ display: 'flex', gap: '2rem', padding: '0 6vw' }}
        >
          <AnimatePresence>
            {filteredProjects.map((proj) => (
              <motion.div 
                key={proj.id} 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.02, rotateY: 5, rotateX: 5, boxShadow: `0 20px 40px ${proj.color1}` }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ 
                  minWidth: '350px', 
                  background: 'rgba(255,255,255,0.03)', 
                  borderRadius: '20px', 
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(10px)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  perspective: 1000
                }}
                data-cursor="Drag"
              >
                <div style={{ height: '190px', background: `linear-gradient(150deg, ${proj.color1}, ${proj.color2} 80%, transparent)`, opacity: 0.8 }}></div>
                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', zIndex: 1, marginTop: '-20px', background: 'linear-gradient(to bottom, transparent, var(--bg-black-2) 20px)' }}>
                  <b style={{ fontFamily: 'var(--font-display)', fontSize: '20px', marginBottom: '12px' }}>{proj.title}</b>
                  <p style={{ color: 'var(--soft)', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>{proj.desc}</p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'auto', marginBottom: '20px' }}>
                    {proj.tags.map(tag => (
                      <span key={tag} style={{ fontSize: '12px', padding: '4px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', color: 'var(--soft)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.a 
                    href={proj.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ display: 'inline-flex', width: 'fit-content', color: 'var(--cyan)', fontSize: '14px', fontWeight: 600, textDecoration: 'none', borderBottom: '1px solid transparent' }} 
                    data-cursor="View"
                    whileHover={{ color: 'var(--lime)', borderBottomColor: 'var(--lime)' }}
                  >
                    View on GitHub ↗
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ProjectsGrid;
