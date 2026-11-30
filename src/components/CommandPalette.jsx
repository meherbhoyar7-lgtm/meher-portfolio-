import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Home, User, Layers, Cpu, Award, GitBranch, Mail, FileText, BookOpen, X } from 'lucide-react';

const CommandPalette = ({ isOpen, setIsOpen }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsOpen]);

  const jumpToSection = (hash) => {
    setIsOpen(false);
    if (location.pathname === '/') {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  const commands = [
    { name: 'Hero · Opening Scene', icon: <Home size={16} />, action: () => jumpToSection('#top') },
    { name: 'About · Identity & Story', icon: <User size={16} />, action: () => jumpToSection('#about') },
    { name: 'Experience & Leadership', icon: <Layers size={16} />, action: () => jumpToSection('#experience') },
    { name: 'Skills · Interactive Architecture', icon: <Cpu size={16} />, action: () => jumpToSection('#skills') },
    { name: 'Projects · 3D Showcase', icon: <Layers size={16} />, action: () => jumpToSection('#work') },
    { name: 'Hackathons & Certifications', icon: <Award size={16} />, action: () => jumpToSection('#achievements') },
    { name: 'GitHub Telemetry', icon: <GitBranch size={16} />, action: () => jumpToSection('#github') },
    { name: 'Contact & Closing Scene', icon: <Mail size={16} />, action: () => jumpToSection('#contact') },
    { name: 'View Full Resume', icon: <FileText size={16} />, action: () => { navigate('/resume'); setIsOpen(false); } },
    { name: 'Blog & Insights', icon: <BookOpen size={16} />, action: () => { navigate('/blog'); setIsOpen(false); } },
  ];

  const filtered = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5,5,7,0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 99990,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '14vh',
            paddingLeft: '16px',
            paddingRight: '16px',
          }}
        >
          <motion.div
            initial={{ scale: 0.96, y: -16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: -16 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '520px',
              background: 'var(--black-2)',
              border: '1px solid var(--line-hover)',
              borderRadius: '18px',
              overflow: 'hidden',
              boxShadow: '0 30px 70px rgba(0,0,0,0.7)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px 18px', borderBottom: '1px solid var(--line)' }}>
              <Search size={18} color="var(--white-muted)" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or page…"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--white)',
                  fontSize: '15px',
                  marginLeft: '12px',
                  fontFamily: 'var(--font-sans)',
                }}
              />
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close palette"
                style={{ background: 'transparent', border: 'none', color: 'var(--white-muted)', cursor: 'pointer', display: 'flex' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ maxHeight: '340px', overflowY: 'auto', padding: '8px' }}>
              {filtered.length === 0 ? (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--white-muted)', fontSize: '14px' }}>
                  No matching destination.
                </div>
              ) : (
                filtered.map((cmd) => (
                  <button
                    key={cmd.name}
                    onClick={cmd.action}
                    data-cursor="Jump"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '11px 14px',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--white)',
                      cursor: 'pointer',
                      borderRadius: '10px',
                      textAlign: 'left',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(124,108,246,0.12)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <span style={{ color: 'var(--accent-bright)', display: 'flex' }}>{cmd.icon}</span>
                    {cmd.name}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
