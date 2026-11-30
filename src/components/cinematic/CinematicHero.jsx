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

  // Scene 1 (Warm Ivory Opening) -> Scene 2 (Deep Navy Identity Stage) background transition
  const stageBg = useTransform(smoothProgress, [0.22, 0.45], ['#f6f3ec', '#0a1020']);

  // Scene 1 typography (Left half, leaves right clear for Meher's upper-body portrait)
  const heroOpacity = useTransform(smoothProgress, [0, 0.14, 0.34], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0.12, 0.36], [0, -64]);
  const heroPointer = useTransform(smoothProgress, (v) => (v > 0.32 ? 'none' : 'auto'));

  // Scene 2 typography (Right half on Deep Navy while Portrait turns smoothly Left)
  const storyOpacity = useTransform(smoothProgress, [0.34, 0.48, 0.76, 0.90], [0, 1, 1, 0]);
  const storyY = useTransform(smoothProgress, [0.34, 0.48, 0.78, 0.92], [44, 0, 0, -36]);
  const storyPointer = useTransform(smoothProgress, (v) => (v >= 0.36 && v <= 0.88 ? 'auto' : 'none'));

  // Subtle architectural background watermark scale/shift
  const watermarkX = useTransform(smoothProgress, [0, 0.5], ['0%', '-12%']);
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.1], [0.65, 0]);

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isMobile) {
    return (
      <section
        ref={stageRef}
        id="top"
        data-surface="light"
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          background: 'var(--ivory)',
          paddingBottom: '3.25rem',
        }}
      >
        <div style={{ position: 'absolute', inset: 0 }}>
          <PortraitScene scrollProgressRef={scrollProgressRef} />
        </div>

        {/* Soft Ivory scrim at bottom for crisp typography without hiding upper body */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, var(--ivory) 24%, rgba(246,243,236,0.78) 44%, transparent 66%)',
          pointerEvents: 'none',
          zIndex: 2,
        }} />

        <div className="section-container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: prefersReduced ? 0 : 1.7 }}
            className="badge-light"
            style={{ marginBottom: '0.85rem' }}
          >
            <span className="dot" />
            KL University · 9.73 CGPA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: prefersReduced ? 0 : 1.85, ease: [0.16, 1, 0.3, 1] }}
            className="display-xl"
            style={{ color: 'var(--ink)', marginBottom: '0.75rem' }}
          >
            MEHER{' '}
            <span className="serif-italic text-gradient">Bhoyar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 2.0 }}
            style={{
              color: 'var(--ink-soft)',
              fontSize: '0.94rem',
              lineHeight: 1.6,
              marginBottom: '1.35rem',
              maxWidth: '38ch',
            }}
          >
            Software Engineer & ML Builder crafting scalable microservices and ethical AI systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 2.15 }}
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
          >
            <a href="#work" className="btn-navy" onClick={(e) => { e.preventDefault(); scrollTo('#work'); }}>
              Selected Work ↗
            </a>
            <a href="#contact" className="btn-outline-dark" onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}>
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
      data-surface="hero-transition"
      style={{
        position: 'relative',
        height: '235vh',
      }}
    >
      {/* Anchor for #about scroll navigation right when Scene 2 reveals Deep Navy Identity */}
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

      <motion.div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          backgroundColor: stageBg,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Subtle studio architectural daylight wash */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 65% 38%, rgba(255,255,255,0.65) 0%, transparent 58%)',
          pointerEvents: 'none',
          zIndex: 0,
        }} />

        {/* Quiet architectural watermark spanning background */}
        <motion.div
          style={{
            position: 'absolute',
            top: '22%',
            left: '4%',
            x: watermarkX,
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(7rem, 15vw, 15rem)',
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: 'rgba(12, 19, 36, 0.032)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 1,
          }}
        >
          ENGINEER · ML
        </motion.div>

        {/* 3D Upper-Body Portrait + Metallic Sculpture Canvas */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
          <PortraitScene scrollProgressRef={scrollProgressRef} />
        </div>

        {/* Scene 1: Editorial Left Composition on Warm Ivory */}
        <motion.div
          className="section-container"
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            opacity: heroOpacity,
            y: heroY,
            pointerEvents: heroPointer,
          }}
        >
          <div style={{ maxWidth: '520px' }}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: prefersReduced ? 0 : 1.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="badge-light">
                <span className="dot" />
                KL University · 9.73 CGPA · Open to Roles
              </span>
            </motion.div>

            <h1 className="display-xl" style={{ color: 'var(--ink)', marginBottom: '1.35rem' }}>
              <div style={{ overflow: 'hidden', paddingBottom: '0.06em' }}>
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: prefersReduced ? 0 : 1.88, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: 'inline-block' }}
                >
                  MEHER
                </motion.span>
              </div>
              <div style={{ overflow: 'hidden', paddingBottom: '0.08em' }}>
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: prefersReduced ? 0 : 2.0, ease: [0.16, 1, 0.3, 1] }}
                  className="serif-italic text-gradient"
                  style={{ display: 'inline-block', paddingRight: '0.1em' }}
                >
                  Bhoyar
                </motion.span>
              </div>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: prefersReduced ? 0 : 2.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                color: 'var(--ink-soft)',
                fontSize: '1.08rem',
                lineHeight: 1.7,
                maxWidth: '42ch',
                marginBottom: '2.15rem',
              }}
            >
              Aspiring Investment Banker & Software Engineer building high-throughput microservices, interactive interfaces, and ethical machine learning models.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: prefersReduced ? 0 : 2.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}
            >
              <MagneticButton>
                <a
                  href="#work"
                  className="btn-navy"
                  data-cursor="Explore"
                  onClick={(e) => { e.preventDefault(); scrollTo('#work'); }}
                >
                  Selected Work ↗
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="#contact"
                  className="btn-outline-dark"
                  data-cursor="Talk"
                  onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                >
                  Start a Conversation
                </a>
              </MagneticButton>
            </motion.div>
          </div>
        </motion.div>

        {/* Scene 2: Deep Navy Identity Stage (Right-aligned while 3D Portrait turns gracefully Left) */}
        <motion.div
          className="section-container"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            zIndex: 10,
            display: 'flex',
            justifyContent: 'flex-end',
            opacity: storyOpacity,
            y: storyY,
            pointerEvents: storyPointer,
          }}
        >
          <div style={{ maxWidth: '520px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#60a5fa',
              marginBottom: '1.25rem',
            }}>
              01 — Identity & Perspective
            </div>

            <h2 className="display-lg" style={{ color: 'var(--white)', marginBottom: '1.75rem', lineHeight: 1.06 }}>
              Driven by curiosity.{' '}
              <span className="serif-italic text-gradient-light">Built for scale.</span>
            </h2>

            <p style={{
              color: 'var(--white-soft)',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              marginBottom: '1.25rem',
            }}>
              Maintaining a <strong style={{ color: 'var(--white)' }}>9.73 CGPA</strong> in B.Tech CSE (Honors) at KL University, I bridge resilient microservice engineering, responsive React interfaces, and fairness-aware ML pipelines.
            </p>

            <p style={{
              color: 'var(--white-soft)',
              fontSize: '0.98rem',
              lineHeight: 1.8,
              marginBottom: '2rem',
            }}>
              As a <strong style={{ color: 'var(--white)' }}>Google Student Ambassador</strong> and <strong style={{ color: 'var(--white)' }}>IIT Bombay E-Cell Campus Ambassador</strong>, I apply leadership built since serving as Head of Student Council.
            </p>

            <div style={{
              borderTop: '1px solid var(--line-dark)',
              paddingTop: '1.15rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <span style={{ color: 'var(--white-muted)', fontSize: '0.92rem', fontStyle: 'italic' }}>
                "Difficulties are part of life, facing them is the art of life."
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#60a5fa' }}>
                SIH '25 & '26
              </span>
            </div>
          </div>
        </motion.div>

        {/* Scroll Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: prefersReduced ? 0 : 2.5, duration: 0.7 }}
          style={{
            position: 'absolute',
            bottom: '24px',
            left: 'var(--side-pad)',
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
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--ink-muted)',
          }}>
            Scroll to explore
          </span>
          <motion.span
            animate={prefersReduced ? {} : { y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            style={{ color: 'var(--blue)', fontSize: '12px' }}
          >
            ↓
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CinematicHero;
