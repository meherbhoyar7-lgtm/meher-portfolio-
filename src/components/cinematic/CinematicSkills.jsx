import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, useScroll, useTransform, useInView, AnimatePresence, useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import WebGLErrorBoundary from './WebGLBoundary';
import { isWebGLAvailable } from '../../utils/webgl';

const SKILLS_DATA = [
  { name: 'Java', cat: 'Languages', projects: ['Real-Time Analytics & Audit Trail Dashboard', 'Interactive Internship Portal'], detail: 'Spring WebFlux reactive streams, concurrency, and algorithmic systems.' },
  { name: 'Python', cat: 'Languages', projects: ['CreditFairML', 'Placement Prediction', 'Fraud & Churn Prediction', 'Analytics Gateway'], detail: 'Primary engine for machine learning pipelines, FastAPI gateways, and data engineering.' },
  { name: 'JavaScript', cat: 'Languages', projects: ['Real-Time Analytics Dashboard', 'Spotify Clone', '3D Web Portfolio'], detail: 'ES6+ reactive state management, WebGL shaders, and event-driven UI.' },
  { name: 'TypeScript', cat: 'Languages', projects: ['Frontend Architecture'], detail: 'Strict component contracts and typed API client interfaces.' },
  { name: 'C / C++', cat: 'Languages', projects: ['Zerone Coding Club'], detail: 'Algorithmic efficiency, competitive programming, and core data structures.' },
  { name: 'SQL', cat: 'Languages', projects: ['Analytics Audit Ledger', 'Internship Portal'], detail: 'Relational schemas, audit trail indexing, and query optimization.' },

  { name: 'React', cat: 'Frontend & 3D', projects: ['Analytics Dashboard', 'Spotify Clone', '3D Portfolio'], detail: 'React 19 concurrent UI, custom hooks, and live Server-Sent Events.' },
  { name: 'Three.js / R3F', cat: 'Frontend & 3D', projects: ['Cinematic 3D Portfolio'], detail: 'Custom GLSL depth shaders, normal-computed lighting, and spatial scenes.' },
  { name: 'Tailwind CSS', cat: 'Frontend & 3D', projects: ['Analytics Dashboard', 'Web Applications'], detail: 'Design tokens, fluid responsive grids, and editorial styling.' },
  { name: 'HTML5 / CSS3', cat: 'Frontend & 3D', projects: ['Spotify Clone', 'UI Systems'], detail: 'Semantic markup, 3D CSS perspective, and accessible transitions.' },

  { name: 'Spring Boot', cat: 'Backend & APIs', projects: ['Real-Time Analytics & Audit Trail Dashboard'], detail: 'Core microservice business logic, event persistence, and REST APIs.' },
  { name: 'FastAPI', cat: 'Backend & APIs', projects: ['Real-Time Analytics & Audit Trail Dashboard'], detail: 'Async Python API gateway routing, validation, and ML serving.' },
  { name: 'Node.js', cat: 'Backend & APIs', projects: ['Analytics Layer', 'Spotify Clone'], detail: 'Event-driven service layer and real-time telemetry handling.' },
  { name: 'Express.js', cat: 'Backend & APIs', projects: ['Spotify Clone', 'REST APIs'], detail: 'Middleware pipelines, routing, and session orchestration.' },

  { name: 'PostgreSQL', cat: 'Data & Cloud', projects: ['Analytics Audit Ledger'], detail: 'Transactional persistence for real-time audit trails.' },
  { name: 'MongoDB', cat: 'Data & Cloud', projects: ['Full-Stack Prototypes'], detail: 'Document-oriented storage for flexible application logs.' },
  { name: 'Docker', cat: 'Data & Cloud', projects: ['Microservice Mesh'], detail: 'Containerizing polyglot services across Java, Python, and Node.' },
  { name: 'Git & GitHub', cat: 'Data & Cloud', projects: ['All Repositories'], detail: 'Branch workflows, collaboration, and CI/CD pipelines.' },

  { name: 'Scikit-learn', cat: 'AI & ML', projects: ['CreditFairML', 'Placement Prediction', 'Fraud & Churn Prediction'], detail: 'Classification ensembles, bias auditing, and cross-validation.' },
  { name: 'Pandas', cat: 'AI & ML', projects: ['CreditFairML', 'Placement Prediction', 'Fraud & Churn Prediction'], detail: 'Feature engineering, class imbalance handling, and analytics.' },
  { name: 'NumPy', cat: 'AI & ML', projects: ['CreditFairML', 'Predictive Models'], detail: 'Vectorized computation and fairness metric formulation.' },
  { name: 'Hugging Face', cat: 'AI & ML', projects: ['Agentic AI Bootcamps'], detail: 'Transformer pipelines and applied ML experimentation.' },
];

const CATEGORIES = ['All', 'Languages', 'Frontend & 3D', 'Backend & APIs', 'Data & Cloud', 'AI & ML'];

function MetallicSkillSculpture({ activeSeed, reducedMotion }) {
  const outerRef = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.24;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        Math.sin(activeSeed * 0.85) * 0.55 + Math.sin(state.clock.elapsedTime * 0.4) * 0.14,
        0.04
      );
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.35;
      coreRef.current.rotation.z = THREE.MathUtils.lerp(
        coreRef.current.rotation.z,
        Math.cos(activeSeed * 1.1) * 0.5,
        0.04
      );
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.32, 1]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} wireframe />
      </mesh>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.85} roughness={0.15} />
      </mesh>
    </group>
  );
}

const CinematicSkills = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(SKILLS_DATA[0]);
  const [webglOk] = useState(() => isWebGLAvailable());
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ['4%', '-16%']);

  const filteredSkills = activeTab === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.cat === activeTab);

  const activeSeed = SKILLS_DATA.findIndex((s) => s.name === selectedSkill?.name) + 1;

  return (
    <section
      ref={sectionRef}
      className="cinematic-section"
      id="skills"
      data-surface="dark"
      style={{ background: 'var(--navy)', color: 'var(--white)' }}
    >
      {/* Kinetic scroll-reactive typography band */}
      <div style={{
        overflow: 'hidden',
        marginBottom: '4rem',
        borderTop: '1px solid var(--line-dark)',
        borderBottom: '1px solid var(--line-dark)',
        padding: '1rem 0',
      }}>
        <motion.div
          style={{
            x: prefersReduced ? 0 : marqueeX,
            whiteSpace: 'nowrap',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.95rem, 2vw, 1.35rem)',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(247,247,250,0.22)',
          }}
        >
          JAVA · SPRING BOOT · PYTHON · FASTAPI · REACT · THREE.JS · SCIKIT-LEARN · PANDAS · POSTGRESQL · DOCKER · NODE.JS
        </motion.div>
      </div>

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3rem' }}
        >
          <span className="badge-dark">
            <span className="dot" />
            03 · Capabilities
          </span>
          <h2 className="display-lg" style={{ color: 'var(--white)', marginBottom: '0.85rem' }}>
            Spatial{' '}
            <span className="serif-italic text-gradient-light">Stack.</span>
          </h2>
          <p style={{ color: 'var(--white-soft)', maxWidth: '540px', fontSize: '0.98rem', lineHeight: 1.7 }}>
            Hover or select any capability to inspect its architecture role and real project usage.
          </p>
        </motion.div>

        <div
          className="skills-split-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(280px, 0.85fr) 1.4fr',
            gap: '3.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left: 3D Metallic Polyhedron Core + Live Context Readout */}
          <div style={{ position: 'sticky', top: '110px' }}>
            <div style={{
              height: '250px',
              position: 'relative',
              borderBottom: '1px solid var(--line-dark)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {webglOk ? (
                <WebGLErrorBoundary fallback={
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#60a5fa' }}>
                    [{selectedSkill.cat}]
                  </div>
                }>
                  <Canvas camera={{ position: [0, 0, 3.6], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
                    <ambientLight intensity={0.65} />
                    <directionalLight position={[4, 5, 4]} intensity={1.8} color="#ffffff" />
                    <directionalLight position={[-4, -3, 2]} intensity={1.1} color="#3b82f6" />
                    <MetallicSkillSculpture activeSeed={activeSeed} reducedMotion={!!prefersReduced} />
                  </Canvas>
                </WebGLErrorBoundary>
              ) : (
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#60a5fa' }}>
                  [{selectedSkill.cat}]
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#60a5fa',
                  marginBottom: '0.45rem',
                }}>
                  {selectedSkill.cat}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  color: 'var(--white)',
                  marginBottom: '0.65rem',
                }}>
                  {selectedSkill.name}
                </h3>
                <p style={{ color: 'var(--white-soft)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                  {selectedSkill.detail}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {selectedSkill.projects.map((p) => (
                    <span
                      key={p}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: 'var(--white)',
                        borderBottom: '1px solid var(--blue-bright)',
                        paddingBottom: '2px',
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Editorial Filter Tabs + Hairline Matrix */}
          <div>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '2rem', flexWrap: 'wrap', borderBottom: '1px solid var(--line-dark)', paddingBottom: '1rem' }}>
              {CATEGORIES.map((cat) => {
                const active = activeTab === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    data-cursor="Filter"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: active ? 'var(--white)' : 'var(--white-muted)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      fontWeight: active ? 600 : 400,
                      letterSpacing: '0.04em',
                      cursor: 'pointer',
                      padding: '4px 0',
                      borderBottom: active ? '1.5px solid #60a5fa' : '1.5px solid transparent',
                      transition: 'color 0.25s, border-color 0.25s',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {filteredSkills.map((skill, i) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <motion.button
                    key={skill.name}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.35, delay: Math.min(i * 0.02, 0.3) }}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onClick={() => setSelectedSkill(skill)}
                    data-cursor="Inspect"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      background: isSelected ? 'linear-gradient(90deg, rgba(59,130,246,0.12), transparent)' : 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--line-dark)',
                      padding: '15px 12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      transition: 'background 0.25s, padding-left 0.25s',
                      paddingLeft: isSelected ? '18px' : '8px',
                    }}
                  >
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.1rem',
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? 'var(--white)' : 'var(--white-soft)',
                      transition: 'color 0.25s',
                    }}>
                      {skill.name}
                    </span>

                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: isSelected ? '#60a5fa' : 'var(--white-muted)',
                    }}>
                      {skill.cat}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicSkills;
