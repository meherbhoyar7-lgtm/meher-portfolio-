import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'GitHub', href: '#github' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '#contact' },
];

const CinematicNav = ({ onOpenPalette }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 80], ['rgba(5,5,7,0)', 'rgba(5,5,7,0.84)']);
  const navBorder = useTransform(scrollY, [0, 80], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.06)']);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (href.startsWith('#')) {
      if (location.pathname === '/') {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    } else {
      navigate(href);
    }
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          backgroundColor: navBg,
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: navBorder,
        }}
      >
        <div
          className="section-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
          }}
        >
          <Link
            to="/"
            onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileOpen(false); }}
            style={{ textDecoration: 'none', zIndex: 501 }}
            data-cursor="Home"
          >
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '19px',
              color: 'var(--white)',
              letterSpacing: '-0.03em',
            }}>
              MB<span style={{ color: 'var(--accent)' }}>.</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor="link"
                style={{
                  color: 'var(--white-soft)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 500,
                  letterSpacing: '0.01em',
                  transition: 'color 0.25s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--white)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--white-soft)')}
              >
                {item.label}
              </a>
            ))}

            {onOpenPalette && (
              <button
                onClick={onOpenPalette}
                data-cursor="Search"
                title="Command Palette (Cmd+K)"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--line)',
                  borderRadius: '8px',
                  padding: '5px 10px',
                  color: 'var(--white-muted)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  cursor: 'pointer',
                  transition: 'border-color 0.25s, color 0.25s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--white)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.color = 'var(--white-muted)'; }}
              >
                ⌘K
              </button>
            )}

            <Link
              to="/resume"
              data-cursor="Resume"
              style={{
                color: 'var(--white)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 600,
                padding: '8px 18px',
                borderRadius: '100px',
                border: '1px solid var(--line-hover)',
                background: 'rgba(255,255,255,0.025)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.background = 'var(--accent-soft)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--line-hover)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
              }}
            >
              Resume
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="hide-desktop"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            data-cursor="Menu"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--white)',
              zIndex: 501,
              width: '34px',
              height: '34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '6px',
              alignItems: 'flex-end',
              cursor: 'pointer',
            }}
          >
            <motion.span animate={{ width: 24, rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7.5 : 0 }} style={{ display: 'block', height: '1.5px', background: 'var(--white)', borderRadius: '2px' }} />
            <motion.span animate={{ opacity: mobileOpen ? 0 : 1, width: 16 }} style={{ display: 'block', height: '1.5px', background: 'var(--white)', borderRadius: '2px' }} />
            <motion.span animate={{ width: mobileOpen ? 24 : 20, rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7.5 : 0 }} style={{ display: 'block', height: '1.5px', background: 'var(--white)', borderRadius: '2px' }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 499,
              background: 'rgba(5, 5, 7, 0.98)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            {[...NAV_ITEMS, { label: 'Resume', href: '/resume' }].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ delay: i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.75rem, 6vw, 2.6rem)',
                  fontWeight: 700,
                  color: 'var(--white)',
                  textDecoration: 'none',
                  padding: '8px 0',
                  letterSpacing: '-0.02em',
                }}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CinematicNav;
