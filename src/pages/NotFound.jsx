import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import MagneticButton from '../components/cinematic/MagneticButton';

const NotFound = () => {
  return (
    <PageWrapper>
      <div
        data-surface="dark"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '120px 24px 60px',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
          background: 'var(--navy)',
        }}
      >
        <div style={{
          position: 'absolute',
          width: '480px',
          height: '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.16) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ position: 'relative', zIndex: 1, maxWidth: '580px' }}
        >
          <span className="section-badge">
            <span className="dot" />
            404 · Route Not Found
          </span>

          <h1 className="display-xl text-gradient" style={{ marginBottom: '1rem' }}>
            404
          </h1>

          <h2 className="display-md" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            Route Not Found
          </h2>

          <p style={{ color: 'var(--white-soft)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2.25rem' }}>
            The route you requested doesn't exist or has been relocated.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <MagneticButton strength={0.2}>
              <Link to="/" className="btn-primary" data-cursor="Home">
                ← Back to Home
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Link to="/contact" className="btn-ghost" data-cursor="Talk">
                Contact
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default NotFound;
