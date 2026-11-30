import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'GitHub', href: '#github' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '#contact' },
];

const CinematicNav = ({ onOpenPalette }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkSurface, setIsDarkSurface] = useState(() => location.pathname !== '/');
  const [scrolled, setScrolled] = useState(false);

  // Detect whether the top navbar overlaps a dark [data-surface="dark"] or bright [data-surface="light"] section
  useEffect(() => {
    const updateSurface = () => {
      setScrolled(window.scrollY > 24);
      if (location.pathname !== '/') {
        setIsDarkSurface(true);
        return;
      }
      const sections = document.querySelectorAll('[data-surface]');
      let active = 'light';
      const probeY = 48;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          // For pinned hero stage that transitions from light to dark around midpoint:
          if (sec.dataset.surface === 'hero-transition') {
            const pct = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
            active = pct > 0.34 ? 'dark' : 'light';
          } else {
            active = sec.dataset.surface;
          }
        }
      });
      setIsDarkSurface(active === 'dark');
    };

    updateSurface();
    window.addEventListener('scroll', updateSurface, { passive: true });
    window.addEventListener('resize', updateSurface);
    return () => {
      window.removeEventListener('scroll', updateSurface);
      window.removeEventListener('resize', updateSurface);
    };
  }, [location.pathname]);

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

  const fg = isDarkSurface ? '#f7f7fa' : '#0c1324';
  const fgSoft = isDarkSurface ? 'rgba(247,247,250,0.68)' : 'rgba(12,19,36,0.66)';
  const navBg = scrolled
    ? (isDarkSurface ? 'rgba(10, 16, 32, 0.84)' : 'rgba(246, 243, 236, 0.86)')
    : 'transparent';
  const borderCol = scrolled
    ? (isDarkSurface ? 'rgba(247,247,250,0.08)' : 'rgba(12,19,36,0.08)')
    : 'transparent';

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
          backgroundColor: navBg,
          borderBottom: `1px solid ${borderCol}`,
          transition: 'background-color 0.4s ease, border-color 0.4s ease',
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
              color: mobileOpen ? '#f7f7fa' : fg,
              letterSpacing: '-0.03em',
              transition: 'color 0.3s',
            }}>
              MB<span style={{ color: 'var(--blue-bright)' }}>.</span>
            </span>
          </Link>

          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor="link"
                style={{
                  color: fgSoft,
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 500,
                  letterSpacing: '0.01em',
                  transition: 'color 0.25s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = fg)}
                onMouseLeave={(e) => (e.currentTarget.style.color = fgSoft)}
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
                  background: isDarkSurface ? 'rgba(255,255,255,0.05)' : 'rgba(12,19,36,0.05)',
                  border: `1px solid ${isDarkSurface ? 'var(--line-dark)' : 'var(--line-light)'}`,
                  borderRadius: '8px',
                  padding: '5px 10px',
                  color: fgSoft,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  cursor: 'pointer',
                  transition: 'border-color 0.25s, color 0.25s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--blue-bright)'; e.currentTarget.style.color = fg; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = isDarkSurface ? 'var(--line-dark)' : 'var(--line-light)'; e.currentTarget.style.color = fgSoft; }}
              >
                ⌘K
              </button>
            )}

            <Link
              to="/resume"
              data-cursor="Resume"
              style={{
                color: isDarkSurface ? '#0a1020' : '#f7f7fa',
                background: fg,
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 600,
                padding: '8px 18px',
                borderRadius: '100px',
                transition: 'transform 0.3s, background 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--blue)';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = fg;
                e.currentTarget.style.color = isDarkSurface ? '#0a1020' : '#f7f7fa';
              }}
            >
              Resume
            </Link>
          </div>

          <button
            className="hide-desktop"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            data-cursor="Menu"
            style={{
              background: 'none',
              border: 'none',
              color: mobileOpen ? '#f7f7fa' : fg,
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
            <motion.span animate={{ width: 24, rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7.5 : 0 }} style={{ display: 'block', height: '1.5px', background: mobileOpen ? '#f7f7fa' : fg, borderRadius: '2px' }} />
            <motion.span animate={{ opacity: mobileOpen ? 0 : 1, width: 16 }} style={{ display: 'block', height: '1.5px', background: mobileOpen ? '#f7f7fa' : fg, borderRadius: '2px' }} />
            <motion.span animate={{ width: mobileOpen ? 24 : 20, rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7.5 : 0 }} style={{ display: 'block', height: '1.5px', background: mobileOpen ? '#f7f7fa' : fg, borderRadius: '2px' }} />
          </button>
        </div>
      </nav>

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
              background: 'rgba(10, 16, 32, 0.98)',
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
                  fontSize: 'clamp(1.75rem, 6vw, 2.5rem)',
                  fontWeight: 700,
                  color: '#f7f7fa',
                  textDecoration: 'none',
                  padding: '8px 0',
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
