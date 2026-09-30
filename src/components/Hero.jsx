import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';
import ThreeBackground from './ThreeBackground';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="hero" id="top" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
      
      <ThreeBackground />

      {/* Dynamic Aurora Orbs Background */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <motion.div className="orb orb-1" animate={{ x: [0, 50, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} />
        <motion.div className="orb orb-2" animate={{ x: [0, -60, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }} />
        <motion.div className="orb orb-3" animate={{ x: [0, 40, 0], y: [0, 60, 0], scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 9, ease: "easeInOut", delay: 2 }} />
      </div>

      {/* Main Content Split Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', maxWidth: '1200px', width: '100%', padding: '0 2rem', zIndex: 2, alignItems: 'center' }}>
        
        {/* Left Side: Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line-dark)', padding: '0.5rem 1rem', borderRadius: '100px', marginBottom: '2rem', backdropFilter: 'blur(10px)' }}>
            <span style={{ color: 'var(--lime)' }}>✦</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--bg-white)', letterSpacing: '0.02em', textTransform: 'uppercase' }}>{t('hero.badge')}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', fontFamily: 'var(--font-display)', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '1.5rem', color: 'var(--bg-white)', display: 'flex', flexWrap: 'wrap' }}>
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              {t('hero.title_part1')}
            </motion.span>
            <div style={{ flexBasis: '100%', height: 0 }}></div>
            <motion.span className="text-gradient" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              {t('hero.title_part2')}
            </motion.span>
          </h1>

          <p style={{ fontSize: '1.15rem', color: 'var(--soft)', marginBottom: '2.5rem', maxWidth: '500px', lineHeight: 1.6, fontWeight: 400 }}>
            <Trans i18nKey="hero.desc">
              Hi, I'm <strong style={{ color: 'var(--bg-white)' }}>Meher Bhoyar</strong> — maintaining a <strong style={{ color: 'var(--cyan)' }}>9.73 CGPA</strong> at KL University while building high-throughput microservices, dynamic react interfaces, and ethical machine learning models.
            </Trans>
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/#skills" className="btn-solid-white" data-cursor="Explore">{t('hero.explore')}</Link>
            <Link to="/contact" className="btn-glass-border" data-cursor="Connect">{t('hero.connect')}</Link>
          </div>
        </motion.div>

        {/* Right Side: Hologram Monolith */}
        <motion.div 
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
          initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        >
          <motion.div 
            className="hologram-monolith" 
            data-cursor="Profile"
            whileHover={{ scale: 1.05, rotateY: -10, rotateX: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="hud-bracket tl"></div>
            <div className="hud-bracket tr"></div>
            <div className="hud-bracket bl"></div>
            <div className="hud-bracket br"></div>
            
            <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 10, background: 'rgba(0,0,0,0.5)', padding: '4px 10px', borderRadius: '100px', border: '1px solid var(--line-dark)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--lime)', boxShadow: '0 0 10px var(--lime)' }}></span>
              <span style={{ fontSize: '10px', color: 'var(--bg-white)', fontWeight: 600, textTransform: 'uppercase' }}>{t('hero.roles')}</span>
            </div>

            <img src="/assets/meher.jpg" alt="Meher Bhoyar" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, filter: 'contrast(1.2)' }} />
            
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%', background: 'linear-gradient(to top, var(--bg-black-2), transparent)', zIndex: 5 }}></div>
            
            <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', zIndex: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4px' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', color: 'var(--bg-white)', letterSpacing: '-0.02em' }}>Meher Bhoyar</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', color: 'var(--cyan)', border: '1px solid var(--cyan)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>DEV-01</span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--soft)', fontWeight: 500 }}>KL University • Sophomore Engineer</div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
