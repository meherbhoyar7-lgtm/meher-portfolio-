import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import MagneticButton from './MagneticButton';

const PROJECTS = [
  {
    id: 1,
    num: '01',
    category: 'Distributed Microservices',
    title: 'Real-Time Analytics & Audit Trail Dashboard',
    desc: 'A microservice system for tracking activity as it happens — a React frontend, Spring Boot core services, a Python gateway, and a Node.js layer working together.',
    architecture: 'Multi-service architecture bridging reactive Java/Spring Boot event processing, asynchronous Python FastAPI mediation, Node.js telemetry streams, and a real-time React visualization layer.',
    highlights: [
      'Multi-language microservice topology (Java, Python, Node.js, React)',
      'Live audit trail tracking & telemetry stream visualization',
      'Modular frontend optimized for rapid state updates',
    ],
    tags: ['React', 'Spring Boot', 'Python', 'Node.js'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    thumbnail: '/thumbnails/analytics-dashboard.svg',
    accent: '#7c6cf6',
  },
  {
    id: 2,
    num: '02',
    category: 'Ethical Machine Learning',
    title: 'CreditFairML',
    desc: 'A machine learning project exploring fairness in credit-approval predictions — built to catch bias before it reaches a real decision.',
    architecture: 'Predictive credit-scoring pipeline built around fairness auditing, confusion-matrix diagnostics, and disparate-impact evaluation across demographic slices.',
    highlights: [
      'Fairness-aware credit evaluation metrics & bias auditing',
      'Confusion matrix & demographic parity diagnostics',
      'Clean Python + Scikit-learn + Pandas experimentation pipeline',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    thumbnail: '/thumbnails/creditfairml.svg',
    accent: '#60a5fa',
  },
  {
    id: 3,
    num: '03',
    category: 'Predictive Analytics',
    title: 'Placement Prediction',
    desc: 'A predictive model estimating campus placement outcomes from academic and skill data — built to see how far the numbers can actually take you.',
    architecture: 'Supervised classification workflow analyzing academic metrics, skill indicators, and feature correlations to forecast placement outcomes.',
    highlights: [
      'Feature engineering across academic and skill datasets',
      'Decision-boundary evaluation & model accuracy benchmarking',
      'Interpretable outcome drivers with Pandas & Scikit-learn',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    thumbnail: '/thumbnails/placement-prediction.svg',
    accent: '#9b8cff',
  },
  {
    id: 4,
    num: '04',
    category: 'Interactive Frontend',
    title: 'Spotify Clone',
    desc: 'A close recreation of Spotify\'s web player — playlists, playback controls, and all — built to master real-world UI and state management.',
    architecture: 'Component-driven media UI reproducing complex playlist navigation, playback state synchronization, and responsive player controls.',
    highlights: [
      'Complex nested UI layout with persistent playback bar',
      'Real-world component state orchestration in React',
      'Responsive styling and smooth media transitions',
    ],
    tags: ['React', 'Node.js', 'CSS'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    thumbnail: '/thumbnails/spotify-clone.svg',
    accent: '#818cf8',
  },
  {
    id: 5,
    num: '05',
    category: 'Risk & Retention ML',
    title: 'Fraud & Churn Prediction',
    desc: 'Two classic hard problems in one project — flagging fraudulent transactions and predicting customer churn before it happens.',
    architecture: 'Dual classification modeling addressing heavily imbalanced transaction anomalies alongside customer retention risk scoring.',
    highlights: [
      'Anomaly flagging for high-imbalance fraud datasets',
      'Customer churn feature importance & retention drivers',
      'End-to-end Scikit-learn + Pandas model evaluation',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    link: 'https://github.com/meherbhoyar7-lgtm',
    thumbnail: '/thumbnails/fraud-churn.svg',
    accent: '#a78bfa',
  },
];

const ALL_TAGS = ['All', ...new Set(PROJECTS.flatMap((p) => p.tags))];

const ProjectPerspectiveCard = ({ project, onInspect }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const prefersReduced = useReducedMotion();

  const onMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -8, ry: px * 10 });
  };

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      style={{
        width: 'min(48vw, 560px)',
        flexShrink: 0,
        transformPerspective: 1200,
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
      }}
    >
      {/* Thumbnail Window */}
      <div
        onClick={() => onInspect(project)}
        data-cursor="Inspect"
        style={{
          position: 'relative',
          aspectRatio: '16 / 9.5',
          overflow: 'hidden',
          borderRadius: '14px',
          border: '1px solid var(--line-hover)',
          background: '#08080c',
          cursor: 'pointer',
          boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
        }}
      >
        <img
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <span style={{
          position: 'absolute',
          top: '14px',
          left: '14px',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          color: '#fff',
          background: 'rgba(5,5,7,0.72)',
          backdropFilter: 'blur(8px)',
          padding: '4px 10px',
          borderRadius: '100px',
          border: '1px solid var(--line)',
        }}>
          {project.num} · {project.category}
        </span>
      </div>

      {/* Open Editorial Metadata (Unboxed) */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--white)', marginBottom: '0.5rem' }}>
          {project.title}
        </h3>
        <p style={{ color: 'var(--white-soft)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '1rem' }}>
          {project.desc}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid var(--line)', paddingTop: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {project.tags.map((tag) => (
              <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--white-muted)' }}>
                {tag}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <button
              onClick={() => onInspect(project)}
              data-cursor="Inspect"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--white)',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Preview ↗
            </button>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GitHub"
              style={{ color: 'var(--accent-bright)', fontSize: '12px', fontWeight: 600, textDecoration: 'none' }}
            >
              GitHub →
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectInspectorModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        background: 'rgba(5,5,7,0.88)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '760px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--black-2)',
          border: '1px solid var(--line-hover)',
          borderRadius: '20px',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
        }}
      >
        <div style={{ position: 'relative', aspectRatio: '16 / 8.5', background: '#08080c', overflow: 'hidden' }}>
          <img
            src={project.thumbnail}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <button
            onClick={onClose}
            data-cursor="Close"
            aria-label="Close preview"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'rgba(5,5,7,0.78)',
              border: '1px solid var(--line-hover)',
              color: 'var(--white)',
              fontSize: '18px',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: 'clamp(22px, 4vw, 34px)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            {project.num} · {project.category}
          </div>
          <h3 className="display-md" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            {project.title}
          </h3>
          <p style={{ color: 'var(--white-soft)', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
            {project.architecture}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.5rem' }}>
            {project.highlights.map((h) => (
              <li key={h} style={{ display: 'flex', gap: '10px', color: 'var(--white-soft)', fontSize: '0.93rem' }}>
                <span style={{ color: 'var(--accent-bright)' }}>▹</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', borderTop: '1px solid var(--line)', paddingTop: '1.25rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tags.map((tag) => (
                <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--white-muted)' }}>
                  #{tag}
                </span>
              ))}
            </div>
            <MagneticButton strength={0.2}>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary" data-cursor="GitHub">
                View on GitHub ↗
              </a>
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CinematicProjects = () => {
  const [activeTag, setActiveTag] = useState('All');
  const [modalProject, setModalProject] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 860 : false
  );
  const [maxShiftPx, setMaxShiftPx] = useState(1400);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 860);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const filteredProjects = activeTag === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.tags.includes(activeTag));

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const sidePad = Math.min(Math.max(window.innerWidth * 0.05, 20), 72);
      setMaxShiftPx(Math.max(0, trackWidth - window.innerWidth + sidePad * 2));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [filteredProjects.length, isMobile]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });

  const trackX = useTransform(smoothProgress, [0.05, 0.95], [0, -maxShiftPx]);

  // Mobile fallback: clean vertical layout
  if (isMobile || prefersReduced || filteredProjects.length <= 2) {
    return (
      <section ref={stageRef} className="cinematic-section" id="work" style={{ background: 'var(--black-2)' }}>
        <div className="section-container">
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="section-badge">
              <span className="dot" />
              04 · Selected Work
            </span>
            <h2 className="display-lg" style={{ marginBottom: '1rem' }}>
              Featured <span className="text-gradient">Projects.</span>
            </h2>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              {ALL_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom: activeTag === tag ? '1px solid var(--accent-bright)' : '1px solid transparent',
                    color: activeTag === tag ? 'var(--white)' : 'var(--white-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    padding: '4px 0',
                    cursor: 'pointer',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '2.5rem' }}>
            {filteredProjects.map((project) => (
              <div key={project.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div
                  onClick={() => setModalProject(project)}
                  style={{ aspectRatio: '16 / 9.5', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--line)', cursor: 'pointer' }}
                >
                  <img src={project.thumbnail} alt={project.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
                  {project.num} · {project.category}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--white)' }}>{project.title}</h3>
                <p style={{ color: 'var(--white-soft)', fontSize: '0.92rem', lineHeight: 1.65 }}>{project.desc}</p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <button onClick={() => setModalProject(project)} style={{ background: 'none', border: 'none', color: 'var(--white)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                    Preview ↗
                  </button>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-bright)', fontSize: '12px', fontWeight: 600, textDecoration: 'none' }}>
                    GitHub →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {modalProject && <ProjectInspectorModal project={modalProject} onClose={() => setModalProject(null)} />}
        </AnimatePresence>
      </section>
    );
  }

  // Desktop: Pinned Horizontal Scroll-Driven 3D Gallery
  return (
    <section
      ref={stageRef}
      id="work"
      style={{
        position: 'relative',
        height: `${Math.max(220, filteredProjects.length * 56)}vh`,
        background: 'var(--black-2)',
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '72px',
      }}>
        {/* Sticky Header & Filters */}
        <div className="section-container" style={{ width: '100%', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="section-badge" style={{ marginBottom: '0.85rem' }}>
                <span className="dot" />
                04 · Selected Work
              </span>
              <h2 className="display-lg">
                Featured <span className="text-gradient">Projects.</span>
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', borderBottom: '1px solid var(--line)', paddingBottom: '0.6rem' }}>
              {ALL_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  data-cursor="Filter"
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom: activeTag === tag ? '1px solid var(--accent-bright)' : '1px solid transparent',
                    color: activeTag === tag ? 'var(--white)' : 'var(--white-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    padding: '4px 0',
                    cursor: 'pointer',
                    transition: 'color 0.25s, border-color 0.25s',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div style={{ overflow: 'visible', paddingLeft: 'var(--side-pad)' }}>
          <motion.div
            ref={trackRef}
            style={{
              x: trackX,
              display: 'flex',
              gap: '3.5rem',
              width: 'max-content',
            }}
          >
            {filteredProjects.map((project) => (
              <ProjectPerspectiveCard
                key={project.id}
                project={project}
                onInspect={setModalProject}
              />
            ))}
          </motion.div>
        </div>

        {/* Scroll Progress Rail for Gallery */}
        <div className="section-container" style={{ width: '100%', marginTop: '2.25rem' }}>
          <div style={{ height: '1px', background: 'var(--line)', position: 'relative' }}>
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '1px',
                width: '100%',
                background: 'var(--accent-bright)',
                transformOrigin: 'left',
                scaleX: smoothProgress,
              }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalProject && <ProjectInspectorModal project={modalProject} onClose={() => setModalProject(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default CinematicProjects;
