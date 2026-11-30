import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import PortraitScene from './PortraitScene';
import MagneticButton from './MagneticButton';

const CinematicHero = () => {
  const stageRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 860 : false
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 860);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgressRef.current = latest;
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Scene 1: Opening Monumental Hero (0.0 -> 0.34)
  const heroOpacity = useTransform(smoothProgress, [0, 0.14, 0.34], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0.12, 0.36], [0, -64]);
  const heroPointer = useTransform(smoothProgress, (v) => (v > 0.32 ? 'none' : 'auto'));

  // Scene 2: Full-bleed Kinetic Editorial Narrative (NO box card!) (0.32 -> 0.88)
  const storyOpacity = useTransform(smoothProgress, [0.30, 0.44, 0.72, 0.88], [0, 1, 1, 0]);
  const storyY = useTransform(smoothProgress, [0.30, 0.44, 0.74, 0.90], [48, 0, 0, -40]);
  const storyPointer = useTransform(smoothProgress, (v) => (v >= 0.34 && v <= 0.86 ? 'auto' : 'none'));

  // Scroll cue fades immediately on scroll
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.1], [0.55, 0]);

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isMobile) {
    return (
      <section
        ref={stageRef}
        id="top"
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          background: 'var(--black)',
          paddingBottom: '3.5rem',
        }}
      >
        <div style={{ position: 'absolute', inset: 0 }}>
          <PortraitScene scrollProgressRef={scrollProgressRef} />
        </div>

        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, var(--black) 20%, rgba(5,5,7,0.68) 46%, transparent 72%)',
          pointerEvents: 'none',
          zIndex: 2,
        }} />

        <div className="section-container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 1.75 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--accent-bright)',
              marginBottom: '0.75rem',
            }}
          >
            KL University · 9.73 CGPA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: prefersReduced ? 0 : 1.9, ease: [0.16, 1, 0.3, 1] }}
            className="display-xl"
            style={{ marginBottom: '0.85rem' }}
          >
            MEHER{' '}
            <span className="text-gradient">BHOYAR</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 2.05 }}
            style={{
              color: 'var(--white-soft)',
              fontSize: '0.94rem',
              lineHeight: 1.65,
              marginBottom: '1.5rem',
              maxWidth: '38ch',
            }}
          >
            Software Engineer & ML Systems Builder crafting distributed architectures and interactive digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 2.2 }}
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
          >
            <a href="#work" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollTo('#work'); }}>
              Selected Work ↗
            </a>
            <a href="#contact" className="btn-ghost" onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}>
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={stageRef}
      id="top"
      style={{
        position: 'relative',
        height: '230vh',
        background: 'var(--black)',
      }}
    >
      {/* Anchor for #about scroll navigation right when Scene 2 reveals the editorial story */}
      <div
        id="about"
        style={{
          position: 'absolute',
          top: '76vh',
          left: 0,
          width: '1px',
          height: '1px',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        {/* Centered Studio 3D Portrait Canvas */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
          <PortraitScene scrollProgressRef={scrollProgressRef} />
        </div>

        {/* Soft bottom gradient so lower editorial typography blends naturally */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '38vh',
            background: 'linear-gradient(to top, var(--black) 18%, rgba(5,5,7,0.65) 58%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        />

        {/* Scene 1: Editorial Studio Opening (Centered Portrait Above, Monumental Type Anchoring Lower Third) */}
        <motion.div
          className="section-container"
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            paddingBottom: '4.5rem',
            opacity: heroOpacity,
            y: heroY,
            pointerEvents: heroPointer,
          }}
        >
          {/* Flanking Studio Micro-Metadata (quiet editorial framing around center portrait) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: prefersReduced ? 0 : 1.75 }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.25rem',
              borderBottom: '1px solid var(--line)',
              paddingBottom: '0.85rem',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--white-muted)',
            }}>
              Full-Stack · ML Engineering
            </span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--accent-bright)',
            }}>
              KL University · 9.73 CGPA
            </span>
          </motion.div>

          {/* Lower Editorial Split: Monumental Name Left + Concise Intent & Magnetic CTAs Right */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '2rem',
          }}>
            <h1 className="display-xl" style={{ margin: 0 }}>
              <div style={{ overflow: 'hidden', paddingBottom: '0.06em' }}>
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: prefersReduced ? 0 : 1.85, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: 'inline-block' }}
                >
                  MEHER{' '}
                  <span className="text-gradient">BHOYAR</span>
                </motion.span>
              </div>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: prefersReduced ? 0 : 2.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ maxWidth: '380px' }}
            >
              <p style={{
                color: 'var(--white-soft)',
                fontSize: '0.96rem',
                lineHeight: 1.65,
                marginBottom: '1.25rem',
              }}>
                Aspiring Investment Banker & Software Engineer crafting high-throughput microservices and ethical machine learning systems.
              </p>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <MagneticButton>
                  <a
                    href="#work"
                    className="btn-primary"
                    data-cursor="Explore"
                    onClick={(e) => { e.preventDefault(); scrollTo('#work'); }}
                  >
                    Selected Work ↗
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <a
                    href="#contact"
                    className="btn-ghost"
                    data-cursor="Talk"
                    onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                  >
                    Contact
                  </a>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scene 2: Pure Unboxed Editorial Identity Narrative (Left side while Portrait turns gracefully Right) */}
        <motion.div
          className="section-container"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            opacity: storyOpacity,
            y: storyY,
            pointerEvents: storyPointer,
          }}
        >
          <div style={{ maxWidth: '540px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--accent-bright)',
              marginBottom: '1.5rem',
            }}>
              01 — Identity & Philosophy
            </div>

            <h2 className="display-lg" style={{ marginBottom: '2rem', lineHeight: 1.06 }}>
              Driven by curiosity.{' '}
              <span style={{ color: 'var(--white-muted)' }}>Built for scale.</span>
            </h2>

            <p style={{
              color: 'var(--white-soft)',
              fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}>
              At KL University I maintain a <strong style={{ color: 'var(--white)', fontWeight: 600 }}>9.73 CGPA</strong> in B.Tech CSE (Honors), uniting reactive backend architecture, expressive web interfaces, and fairness-aware machine learning.
            </p>

            <p style={{
              color: 'var(--white-soft)',
              fontSize: 'clamp(0.95rem, 1.3vw, 1.05rem)',
              lineHeight: 1.8,
              marginBottom: '2.25rem',
            }}>
              As a <strong style={{ color: 'var(--white)', fontWeight: 600 }}>Google Student Ambassador</strong> and <strong style={{ color: 'var(--white)', fontWeight: 600 }}>IIT Bombay E-Cell Campus Ambassador</strong>, I bring student leadership experience from serving as Head of Student Council to technical communities.
            </p>

            {/* Hairline editorial quote strip */}
            <div style={{
              borderTop: '1px solid var(--line)',
              paddingTop: '1.25rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <span style={{ color: 'var(--white-muted)', fontSize: '0.92rem', fontStyle: 'italic' }}>
                "Difficulties are part of life, facing them is the art of life."
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
                SIH '25 & '26 Cleared
              </span>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: prefersReduced ? 0 : 2.5, duration: 0.8 }}
          style={{
            position: 'absolute',
            bottom: '18px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            zIndex: 10,
            opacity: scrollCueOpacity,
            pointerEvents: 'none',
          }}
        >
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--white-muted)',
          }}>
            Scroll
          </span>
          <motion.span
            animate={prefersReduced ? {} : { y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            style={{ color: 'var(--accent-bright)', fontSize: '12px' }}
          >
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
};

export default CinematicHero;
