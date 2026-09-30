import React from 'react';
import { motion } from 'framer-motion';
import { Music } from 'lucide-react';

const SpotifyWidget = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        zIndex: 100,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
        padding: '12px 16px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        cursor: 'pointer'
      }}
      whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.06)' }}
    >
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '8px',
        background: 'var(--gradient-aurora)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff'
      }}>
        <Music size={20} />
      </div>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '11px', color: '#1DB954', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Now Playing</span>
          
          {/* Animated Equalizer */}
          <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end', height: '10px' }}>
            <motion.div animate={{ height: ['3px', '10px', '3px'] }} transition={{ repeat: Infinity, duration: 0.5 }} style={{ width: '2px', background: '#1DB954', borderRadius: '2px' }} />
            <motion.div animate={{ height: ['6px', '3px', '8px'] }} transition={{ repeat: Infinity, duration: 0.7 }} style={{ width: '2px', background: '#1DB954', borderRadius: '2px' }} />
            <motion.div animate={{ height: ['4px', '10px', '5px'] }} transition={{ repeat: Infinity, duration: 0.6 }} style={{ width: '2px', background: '#1DB954', borderRadius: '2px' }} />
          </div>
        </div>
        <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--bg-white)', marginTop: '2px' }}>
          Starboy
        </div>
        <div style={{ fontSize: '12px', color: 'var(--soft)' }}>
          The Weeknd, Daft Punk
        </div>
      </div>
    </motion.div>
  );
};

export default SpotifyWidget;
