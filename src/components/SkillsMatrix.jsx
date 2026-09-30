import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SKILLS_DATA = [
  { name: 'Java', cat: 'Languages', level: 'Advanced', icon: '☕️' },
  { name: 'Python', cat: 'Languages', level: 'Advanced', icon: '🐍' },
  { name: 'JavaScript', cat: 'Languages', level: 'Advanced', icon: 'JS' },
  { name: 'TypeScript', cat: 'Languages', level: 'Intermediate', icon: 'TS' },
  { name: 'C', cat: 'Languages', level: 'Intermediate', icon: 'C' },
  { name: 'SQL', cat: 'Languages', level: 'Advanced', icon: '💾' },
  
  { name: 'React', cat: 'Frontend', level: 'Advanced', icon: '⚛️' },
  { name: 'Tailwind CSS', cat: 'Frontend', level: 'Advanced', icon: '🌊' },
  { name: 'HTML5 / CSS3', cat: 'Frontend', level: 'Advanced', icon: '🎨' },
  
  { name: 'Spring Boot', cat: 'Backend', level: 'Advanced', icon: '🍃' },
  { name: 'Node.js', cat: 'Backend', level: 'Intermediate', icon: '🟢' },
  { name: 'Express.js', cat: 'Backend', level: 'Intermediate', icon: '🚂' },
  { name: 'FastAPI', cat: 'Backend', level: 'Advanced', icon: '⚡️' },
  
  { name: 'PostgreSQL', cat: 'Database & Tools', level: 'Advanced', icon: '🐘' },
  { name: 'MongoDB', cat: 'Database & Tools', level: 'Intermediate', icon: '🍃' },
  { name: 'Docker', cat: 'Database & Tools', level: 'Intermediate', icon: '🐳' },
  { name: 'Git & GitHub', cat: 'Database & Tools', level: 'Advanced', icon: '🐙' },
  
  { name: 'Scikit-learn', cat: 'AI & ML', level: 'Advanced', icon: '🧠' },
  { name: 'Pandas', cat: 'AI & ML', level: 'Advanced', icon: '🐼' },
  { name: 'NumPy', cat: 'AI & ML', level: 'Advanced', icon: '🔢' },
  { name: 'Hugging Face', cat: 'AI & ML', level: 'Intermediate', icon: '🤗' }
];

const CATEGORIES = ['All', 'Languages', 'Frontend', 'Backend', 'Database & Tools', 'AI & ML'];

const SkillsMatrix = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredSkills = activeTab === 'All' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter(s => s.cat === activeTab);

  return (
    <section className="section" id="skills" style={{ background: 'var(--bg-black-2)', padding: '10rem 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        
        <motion.div 
          style={{ marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--bg-white)', marginBottom: '1rem' }}>The Matrix</h2>
          <p style={{ color: 'var(--soft)', maxWidth: '600px', fontSize: '1.1rem' }}>
            A comprehensive breakdown of the languages, frameworks, and tools I use to build robust, scalable systems and intelligent models.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="matrix-tabs">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`matrix-tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
              data-cursor="Filter"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="matrix-skills-grid">
          <AnimatePresence>
            {filteredSkills.map((skill, i) => (
              <motion.div 
                key={skill.name}
                initial={{ opacity: 0, rotateY: -90, z: -100 }}
                animate={{ opacity: 1, rotateY: 0, z: 0 }}
                exit={{ opacity: 0, rotateY: 90, z: -100 }}
                transition={{ duration: 0.5, delay: i * 0.05, type: 'spring', bounce: 0.4 }}
                className="matrix-skill-card"
                data-cursor="Inspect"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.2)', boxShadow: '0 10px 30px rgba(0,240,255,0.15)' }}
                style={{ transformPerspective: 1000, transformOrigin: 'center left' }}
              >
                <div className="skill-card-icon-wrap" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.2)' }}>
                  {skill.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="skill-card-name">
                    {skill.name}
                    <span className="skill-card-level" style={{ borderColor: 'rgba(204, 255, 0, 0.4)', color: 'var(--lime)', fontWeight: 600 }}>{skill.level}</span>
                  </div>
                  <div className="skill-card-cat" style={{ color: 'var(--soft)' }}>{skill.cat}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default SkillsMatrix;
