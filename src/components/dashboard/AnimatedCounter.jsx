import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const AnimatedCounter = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 900,
  fallback = '—',
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    typeof value === 'number' && Number.isFinite(value) && prefersReduced ? value : 0
  );
  const prevValueRef = useRef(0);

  useEffect(() => {
    if (typeof value !== 'number' || !Number.isFinite(value)) return;
    if (!inView || prefersReduced) return;

    const startVal = prevValueRef.current;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Expo ease out
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const current = startVal + (value - startVal) * eased;
      setDisplay(current);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        prevValueRef.current = value;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, inView, duration, prefersReduced]);

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return <span ref={ref}>{fallback}</span>;
  }

  const activeValue = prefersReduced ? value : display;
  const formatted =
    decimals > 0
      ? Number(activeValue).toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(activeValue).toLocaleString('en-US');

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
