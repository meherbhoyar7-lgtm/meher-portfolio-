import React, { useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue, useReducedMotion } from 'framer-motion';

const CinematicCursor = () => {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const springConfig = { damping: 24, stiffness: 320, mass: 0.45 };
  const sx = useSpring(x, springConfig);
  const sy = useSpring(y, springConfig);

  const [hoverState, setHoverState] = useState('default');
  const [isVisible, setIsVisible] = useState(false);
  const prefersReduced = useReducedMotion();
  const [isFinePointer] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(pointer: coarse)').matches : false
  );
  const enabled = isFinePointer && !prefersReduced;

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('has-custom-cursor');
    return () => document.body.classList.remove('has-custom-cursor');
  }, [enabled]);

  const onMouseMove = useCallback((e) => {
    x.set(e.clientX);
    y.set(e.clientY);
    dotX.set(e.clientX);
    dotY.set(e.clientY);
    setIsVisible(true);
  }, [x, y, dotX, dotY]);

  useEffect(() => {
    if (!enabled) return;
    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);
    const handleHoverIn = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      setHoverState(target ? target.dataset.cursor || 'link' : 'default');
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseover', handleHoverIn);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseover', handleHoverIn);
    };
  }, [enabled, onMouseMove]);

  if (!enabled) return null;

  const isHovering = hoverState !== 'default';
  const size = isHovering ? (hoverState === 'link' ? 44 : 62) : 26;

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          borderRadius: '50%',
          border: isHovering ? '1.5px solid #2563eb' : '1px solid rgba(148, 163, 184, 0.7)',
          background: isHovering ? 'rgba(37, 99, 235, 0.14)' : 'transparent',
          backdropFilter: isHovering ? 'blur(4px)' : 'none',
          pointerEvents: 'none',
          zIndex: 100000,
          x: sx,
          y: sy,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          mixBlendMode: isHovering ? 'normal' : 'difference',
        }}
        animate={{ width: size, height: size }}
        transition={{ type: 'spring', damping: 22, stiffness: 380 }}
      >
        {isHovering && hoverState !== 'link' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '9px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#2563eb',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {hoverState}
          </motion.span>
        )}
      </motion.div>

      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: '#ffffff',
          mixBlendMode: 'difference',
          pointerEvents: 'none',
          zIndex: 100001,
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible && !isHovering ? 1 : 0,
        }}
      />
    </>
  );
};

export default CinematicCursor;
