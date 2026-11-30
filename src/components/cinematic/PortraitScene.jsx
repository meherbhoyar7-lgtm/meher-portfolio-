import React, { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';

/* ═══════════════════════════════════════════════════
   Interactive 3D Perspective Studio Portrait
   Displays Meher's exact original photograph
   (/assets/meher-polo.jpg) crisp and unaltered with
   mouse-tracked 3D tilt, moving cursor light sheen,
   subtle floating motion, and scroll choreography.
   ═══════════════════════════════════════════════════ */

const PortraitScene = ({ smoothProgress, isMobile = false }) => {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  // Normalized mouse [-1, 1] with crisp spring physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (prefersReduced || isMobile) return;
    const onMove = (e) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mouseX, mouseY, prefersReduced, isMobile]);

  // Interactive 3D tilt driven by pointer
  const tiltRotateY = useTransform(springX, [-1, 1], [-8, 8]);
  const tiltRotateX = useTransform(springY, [-1, 1], [6, -6]);
  const innerShiftX = useTransform(springX, [-1, 1], [6, -6]);
  const innerShiftY = useTransform(springY, [-1, 1], [6, -6]);

  // Subtle specular light reflection tracking cursor over the glass frame
  const sheenX = useTransform(springX, [-1, 1], ['20%', '80%']);
  const sheenY = useTransform(springY, [-1, 1], ['20%', '80%']);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.03) 38%, transparent 72%)`;

  // Scroll choreography synced cleanly with CinematicHero sticky progress [0 -> 1]
  const fallbackProgress = useMotionValue(0);
  const progress = smoothProgress || fallbackProgress;

  const scrollX = useTransform(
    progress,
    [0, 0.12, 0.46, 0.78, 1.0],
    ['19vw', '19vw', '-19vw', '-19vw', '-24vw']
  );
  const scrollY = useTransform(progress, [0, 0.78, 1.0], [0, 0, -24]);
  const scrollYaw = useTransform(progress, [0, 0.14, 0.46, 0.78, 1.0], [-5, -5, 6, 6, 11]);
  const scrollScale = useTransform(progress, [0, 0.46, 0.78, 1.0], [1, 0.96, 0.96, 0.84]);
  const scrollOpacity = useTransform(progress, [0, 0.80, 0.98], [1, 1, 0]);

  const frameBorder = useTransform(
    progress,
    [0.24, 0.45],
    ['rgba(12, 19, 36, 0.14)', 'rgba(96, 165, 250, 0.30)']
  );
  const frameBg = useTransform(
    progress,
    [0.24, 0.45],
    ['rgba(250, 249, 245, 0.92)', 'rgba(13, 21, 42, 0.85)']
  );

  // Mobile card: crisp untouched 3:4 portrait neatly framed above intro text
  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: prefersReduced ? 0 : 1.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: 'min(74vw, 290px)',
          aspectRatio: '3 / 4',
          borderRadius: '18px',
          padding: '8px',
          background: 'rgba(250, 249, 245, 0.95)',
          border: '1px solid rgba(12, 19, 36, 0.12)',
          boxShadow: '0 24px 50px rgba(12, 19, 36, 0.14)',
          margin: '0 auto',
        }}
      >
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '12px',
          overflow: 'hidden',
        }}>
          <img
            src="/assets/meher-polo.jpg"
            alt="Meher Bhoyar"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              display: 'block',
            }}
          />
        </div>
      </motion.div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: 1400,
        pointerEvents: 'none',
        zIndex: 4,
      }}
    >
      <motion.div
        style={{
          x: scrollX,
          y: scrollY,
          scale: scrollScale,
          opacity: scrollOpacity,
          transformStyle: 'preserve-3d',
          pointerEvents: 'auto',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: prefersReduced ? 0 : 1.45, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Outer scroll yaw + gentle floating breath */}
          <motion.div
            animate={
              prefersReduced
                ? {}
                : {
                    y: [0, -6, 0],
                  }
            }
            transition={{
              y: { repeat: Infinity, duration: 5.4, ease: 'easeInOut' },
            }}
            style={{
              rotateY: prefersReduced ? 0 : scrollYaw,
              transformStyle: 'preserve-3d',
            }}
          >
          <motion.div
            style={{
              rotateX: prefersReduced ? 0 : tiltRotateX,
              rotateY: prefersReduced ? 0 : tiltRotateY,
              transformStyle: 'preserve-3d',
              height: 'min(70vh, 570px)',
              maxWidth: '38vw',
              aspectRatio: '3 / 4',
              borderRadius: '22px',
              padding: '10px',
              backgroundColor: frameBg,
              border: '1px solid',
              borderColor: frameBorder,
              boxShadow: hovered
                ? '0 38px 80px rgba(6, 9, 20, 0.28), 0 0 0 1px rgba(59, 130, 246, 0.22)'
                : '0 28px 65px rgba(6, 9, 20, 0.20)',
              transition: 'box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
              position: 'relative',
            }}
          >
            {/* Photographic Stage — Original untouched photo */}
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '14px',
                overflow: 'hidden',
                position: 'relative',
                transform: 'translateZ(14px)',
              }}
            >
              <motion.img
                src="/assets/meher-polo.jpg"
                alt="Meher Bhoyar"
                style={{
                  width: '104%',
                  height: '104%',
                  marginLeft: '-2%',
                  marginTop: '-2%',
                  objectFit: 'cover',
                  objectPosition: 'center center',
                  display: 'block',
                  x: prefersReduced ? 0 : innerShiftX,
                  y: prefersReduced ? 0 : innerShiftY,
                  scale: hovered ? 1.02 : 1,
                  transition: 'scale 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />

              {/* Subtle moving glass light reflection */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: sheenBg,
                    pointerEvents: 'none',
                    mixBlendMode: 'soft-light',
                  }}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PortraitScene;
