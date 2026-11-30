import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const CinematicPreloader = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState(0); // 0=black, 1=reveal, 2=exit

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }
    const t1 = setTimeout(() => setPhase(1), 160);
    const t2 = setTimeout(() => setPhase(2), 1850);
    const t3 = setTimeout(() => onComplete?.(), 2450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [prefersReduced, onComplete]);

  if (prefersReduced) return null;

  const letterVariants = {
    hidden: { y: '115%', rotateX: -75, opacity: 0 },
    visible: (i) => ({
      y: '0%',
      rotateX: 0,
      opacity: 1,
      transition: {
        duration: 0.75,
        delay: i * 0.04,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const firstName = 'MEHER';
  const lastName = 'BHOYAR';

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          exit={{ opacity: 0, y: '-4%' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: '#050507',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.45rem',
          }}
        >
          {/* Subtle atmospheric core */}
          <div style={{
            position: 'absolute',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,108,246,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <motion.div
            initial={{ scaleX: 0 }}
            animate={phase >= 1 ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{
              width: '140px',
              height: '1px',
              background: 'rgba(255,255,255,0.16)',
              marginBottom: '1.25rem',
            }}
          />

          <div style={{ overflow: 'hidden', perspective: '600px', display: 'flex' }}>
            {phase >= 1 && firstName.split('').map((char, i) => (
              <motion.span
                key={`f-${i}`}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.2rem, 6vw, 4.4rem)',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  color: 'var(--white)',
                  transformOrigin: 'bottom center',
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <div style={{ overflow: 'hidden', perspective: '600px', display: 'flex' }}>
            {phase >= 1 && lastName.split('').map((char, i) => (
              <motion.span
                key={`l-${i}`}
                custom={i + firstName.length}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.2rem, 6vw, 4.4rem)',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  color: 'rgba(244,244,246,0.42)',
                  transformOrigin: 'bottom center',
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={phase >= 1 ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
            style={{
              width: '140px',
              height: '1px',
              background: 'rgba(255,255,255,0.16)',
              marginTop: '1.25rem',
            }}
          />

          <motion.span
            initial={{ opacity: 0 }}
            animate={phase >= 1 ? { opacity: 0.45 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--white)',
              marginTop: '1.5rem',
            }}
          >
            KL University · Software & ML
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicPreloader;
