import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Home, FileText, Briefcase, Mail, Moon, Sun, X } from 'lucide-react';

const CommandPalette = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commands = [
    { name: 'Home', icon: <Home size={18} />, action: () => { navigate('/'); setIsOpen(false); } },
    { name: 'Resume', icon: <FileText size={18} />, action: () => { navigate('/resume'); setIsOpen(false); } },
    { name: 'Blog', icon: <Briefcase size={18} />, action: () => { navigate('/blog'); setIsOpen(false); } },
    { name: 'Contact', icon: <Mail size={18} />, action: () => { navigate('/contact'); setIsOpen(false); } },
    { name: 'Toggle Theme', icon: isDark ? <Sun size={18} /> : <Moon size={18} />, action: () => { toggleTheme(); setIsOpen(false); } },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '15vh'
          }}
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -20 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '500px',
              background: 'var(--bg-black-2)',
              border: '1px solid var(--line-light)',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px', borderBottom: '1px solid var(--line-dark)' }}>
              <Search size={20} color="var(--soft)" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--bg-white)',
                  fontSize: '16px',
                  marginLeft: '12px',
                  fontFamily: 'var(--font-sans)'
                }}
              />
              <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--soft)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <div style={{ maxHeight: '300px', overflowY: 'auto', padding: '8px' }}>
              {filteredCommands.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: 'var(--soft)' }}>No results found.</div>
              ) : (
                filteredCommands.map((cmd, index) => (
                  <button
                    key={index}
                    onClick={cmd.action}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--bg-white)',
                      cursor: 'pointer',
                      borderRadius: '8px',
                      textAlign: 'left',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '15px'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ color: 'var(--soft)' }}>{cmd.icon}</span>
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
