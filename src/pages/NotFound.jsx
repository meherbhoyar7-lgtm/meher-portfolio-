import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const NotFound = () => {
  return (
    <PageWrapper>
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center'
      }}>
        {/* Glow Orbs */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <motion.div
            className="orb"
            style={{ width: '500px', height: '500px', background: 'var(--magenta)', top: '10%', left: '15%' }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ repeat: Infinity, duration: 8 }}
          />
          <motion.div
            className="orb"
            style={{ width: '600px', height: '600px', background: 'var(--cyan)', bottom: '10%', right: '15%' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ repeat: Infinity, duration: 10 }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative', zIndex: 1, maxWidth: '600px' }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,42,133,0.1)',
            border: '1px solid rgba(255,42,133,0.3)',
            padding: '6px 16px',
            borderRadius: '100px',
            color: 'var(--magenta)',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '24px'
          }}>
            <span>●</span> 404 — Coordinate Not Found
          </div>

          <h1 style={{
            fontSize: 'clamp(5rem, 14vw, 9rem)',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            lineHeight: 0.9,
            marginBottom: '20px',
            letterSpacing: '-0.05em'
          }}>
            <span className="text-gradient">404</span>
          </h1>

          <h2 style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            color: 'var(--bg-white)',
            marginBottom: '16px',
            fontWeight: 700
          }}>
            Lost in the Digital Cosmos
          </h2>

          <p style={{
            color: 'var(--soft)',
            fontSize: '1.1rem',
            lineHeight: 1.6,
            marginBottom: '36px'
          }}>
            The node or coordinates you are attempting to access do not exist or have been shifted to another sector.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/"
              className="btn-solid-white"
              data-cursor="Home"
              style={{ textDecoration: 'none' }}
            >
              ← Back to Mission Control
            </Link>
            <Link
              to="/contact"
              className="btn-glass-border"
              data-cursor="Connect"
              style={{ textDecoration: 'none' }}
            >
              Contact Support
            </Link>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default NotFound;
