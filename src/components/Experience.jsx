import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const EXPERIENCE = [
  {
    role: "Campus Ambassador",
    company: "E-Cell, IIT Bombay",
    date: "Jun 2026 – Present",
    desc: "Promoting emerging tech tools and fostering a culture of entrepreneurship and innovation among university students.",
    color: "var(--magenta)"
  },
  {
    role: "Google Student Ambassador",
    company: "Google",
    date: "Apr 2026 – Present",
    desc: "Selected to promote artificial intelligence tools and lead technical initiatives across the university campus.",
    color: "var(--cyan)"
  },
  {
    role: "Active Member",
    company: "MyBharat (Govt. of India)",
    date: "Present",
    desc: "Engaging in national youth development initiatives, civic engagement, and community building.",
    color: "var(--lime)"
  },
  {
    role: "Head of Student Council",
    company: "High School",
    date: "10th Grade",
    desc: "Led the entire student body, organizing school-wide events and effectively representing student interests to administration.",
    color: "var(--violet)"
  }
];

const Experience = () => {
  const containerRef = useRef(null);
  const { t } = useTranslation();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="section" id="experience" style={{ padding: '6rem 6vw', background: 'var(--bg-black-2)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line-dark)', padding: '0.5rem 1rem', borderRadius: '100px', marginBottom: '1.5rem' }}>
            <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} style={{ color: 'var(--violet)', display: 'inline-block' }}>✦</motion.span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--bg-white)', letterSpacing: '0.02em', textTransform: 'uppercase' }}>{t('exp.badge', 'Leadership')}</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: '1rem', color: 'var(--bg-white)', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
            {t('exp.title', 'Experience & ')}<span className="text-gradient">{t('exp.title_gradient', 'Impact.')}</span>
          </h2>
        </motion.div>

        <div ref={containerRef} style={{ position: 'relative', marginLeft: '20px', paddingLeft: '40px' }}>
          {/* Static Background SVG Line */}
          <div style={{ position: 'absolute', left: '-2px', top: '0', bottom: '0', width: '2px', background: 'rgba(255,255,255,0.1)' }} />
          
          {/* Animated Scroll SVG Line */}
          <motion.div 
            style={{ 
              position: 'absolute', 
              left: '-2px', 
              top: '0', 
              width: '2px', 
              background: 'var(--gradient-aurora)',
              height: lineHeight,
              transformOrigin: 'top'
            }} 
          />

          {EXPERIENCE.map((exp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.5, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1, type: 'spring', bounce: 0.5 }}
              style={{ position: 'relative', marginBottom: i === EXPERIENCE.length - 1 ? 0 : '4rem', transformOrigin: 'left center' }}
              data-cursor="Read"
            >
              {/* Timeline Dot */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3, type: 'spring' }}
                style={{ position: 'absolute', left: '-49px', top: '0', width: '16px', height: '16px', borderRadius: '50%', background: exp.color, boxShadow: `0 0 20px ${exp.color}`, border: '4px solid var(--bg-black-2)', zIndex: 2 }}
              />
              
              <motion.div 
                whileHover={{ x: 10, backgroundColor: 'rgba(255,255,255,0.05)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--bg-white)', fontFamily: 'var(--font-display)' }}>{exp.role}</h3>
                    <div style={{ color: exp.color, fontWeight: 600, fontSize: '1.1rem', marginTop: '4px' }}>{exp.company}</div>
                  </div>
                  <span style={{ fontSize: '0.9rem', color: 'var(--soft)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '100px' }}>{exp.date}</span>
                </div>
                <p style={{ color: 'var(--soft)', fontSize: '1.05rem', lineHeight: 1.6 }}>{exp.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
