import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const CinematicPreloader = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }
    const t1 = setTimeout(() => setPhase(1), 120);
    const t2 = setTimeout(() => setPhase(2), 1650);
    const t3 = setTimeout(() => onComplete?.(), 2250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [prefersReduced, onComplete]);

  if (prefersReduced) return null;

  const letterVariants = {
    hidden: { y: '115%', opacity: 0 },
    visible: (i) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.7,
        delay: i * 0.035,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: '#f6f3ec',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            borderBottom: '1px solid rgba(12, 19, 36, 0.12)',
          }}
        >
          <div style={{ overflow: 'hidden', display: 'flex' }}>
            {phase >= 1 && 'MEHER'.split('').map((char, i) => (
              <motion.span
                key={`f-${i}`}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.4rem, 6vw, 4.4rem)',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#0c1324',
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <div style={{ overflow: 'hidden', display: 'flex' }}>
            {phase >= 1 && 'BHOYAR'.split('').map((char, i) => (
              <motion.span
                key={`l-${i}`}
                custom={i + 5}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(2.5rem, 6.2vw, 4.6rem)',
                  fontWeight: 400,
                  letterSpacing: '0.08em',
                  color: '#2563eb',
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={phase >= 1 ? { opacity: 0.5 } : {}}
            transition={{ duration: 0.6, delay: 0.55 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#0c1324',
              marginTop: '1.25rem',
            }}
          >
            Portfolio · 2026
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicPreloader;
