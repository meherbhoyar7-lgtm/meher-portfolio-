import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sun, Moon, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useSound from 'use-sound';
import { useTranslation } from 'react-i18next';

// Free to use UI sounds from Google
const HOVER_SOUND = 'https://actions.google.com/sounds/v1/ui/click_fast.ogg';
const CLICK_SOUND = 'https://actions.google.com/sounds/v1/ui/button_click.ogg';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'pt', label: 'Português' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ja', label: '日本語' },
  { code: 'zh', label: '中文' },
  { code: 'ru', label: 'Русский' },
  { code: 'ar', label: 'العربية' },
  { code: 'ko', label: '한국어' }
];

const Navbar = ({ isDark, toggleTheme }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [showLangMenu, setShowLangMenu] = useState(false);

  const [playHover] = useSound(HOVER_SOUND, { volume: 0.1 });
  const [playClick] = useSound(CLICK_SOUND, { volume: 0.2 });

  const handleNavClick = (e, hash) => {
    e.preventDefault();
    playClick();
    if (location.pathname === '/') {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/${hash}`);
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const toggleLanguageMenu = () => {
    playClick();
    setShowLangMenu(!showLangMenu);
  };

  const selectLanguage = (code) => {
    playClick();
    i18n.changeLanguage(code);
    setShowLangMenu(false);
  };

  const handleThemeToggle = () => {
    playClick();
    toggleTheme();
  };

  const navBg = isDark ? 'rgba(30, 30, 35, 0.92)' : 'rgba(245, 244, 239, 0.92)';
  const navText = isDark ? 'var(--bg-white)' : 'var(--ink)';

  return (
    <nav style={{
      position: 'fixed', top: '22px', left: 0, right: 0,
      zIndex: 200, display: 'flex', justifyContent: 'center', padding: '0 20px'
    }}>
      <div style={{
        position: 'relative', display: 'flex', alignItems: 'center', gap: '28px',
        background: navBg, color: navText,
        border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(16,16,20,0.06)', 
        borderRadius: '999px',
        padding: '10px 12px 10px 20px', backdropFilter: 'blur(14px)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
        transition: 'all 0.3s ease'
      }}>
        <Link to="/" onClick={() => { playClick(); window.scrollTo(0,0); }} onMouseEnter={() => playHover()} style={{ fontWeight: 700, fontSize: '16px', letterSpacing: '-0.02em', color: 'var(--violet)', textDecoration: 'none' }}>MB</Link>
        
        <div style={{ display: 'flex', gap: '22px', fontSize: '14px', color: isDark ? 'var(--soft)' : 'var(--ink-soft)' }} className="nav-links-container">
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')} onMouseEnter={() => playHover()} data-cursor="View" style={{ textDecoration: 'none', color: 'inherit' }}>{t('nav.about', 'About')}</a>
          <a href="#skills" onClick={(e) => handleNavClick(e, '#skills')} onMouseEnter={() => playHover()} data-cursor="View" style={{ textDecoration: 'none', color: 'inherit' }}>{t('nav.skills', 'Skills')}</a>
          <a href="#work" onClick={(e) => handleNavClick(e, '#work')} onMouseEnter={() => playHover()} data-cursor="View" style={{ textDecoration: 'none', color: 'inherit' }}>{t('nav.work', 'Work')}</a>
          <Link to="/blog" onClick={() => playClick()} onMouseEnter={() => playHover()} data-cursor="View" style={{ textDecoration: 'none', color: 'inherit' }}>{t('nav.blog', 'Blog')}</Link>
          <Link to="/contact" onClick={() => playClick()} onMouseEnter={() => playHover()} data-cursor="View" style={{ textDecoration: 'none', color: 'inherit' }}>{t('nav.contact', 'Contact')}</Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ position: 'relative' }}>
            <button onClick={toggleLanguageMenu} onMouseEnter={() => playHover()} data-cursor="Click" style={{
              background: showLangMenu ? 'rgba(255,255,255,0.1)' : 'none', border: 'none', color: 'inherit', cursor: 'pointer',
              display: 'flex', alignItems: 'center', padding: '6px 8px', gap: '6px', fontSize: '12px', fontWeight: 600, borderRadius: '8px', transition: 'all 0.2s'
            }}>
              <Globe size={16} />
              {i18n.language.toUpperCase()}
            </button>

            <AnimatePresence>
              {showLangMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '8px',
                    background: isDark ? 'rgba(20,20,25,0.95)' : 'rgba(255,255,255,0.95)',
                    border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                    borderRadius: '12px',
                    padding: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                    minWidth: '120px',
                    maxHeight: '300px',
                    overflowY: 'auto'
                  }}
                >
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => selectLanguage(lang.code)}
                      onMouseEnter={() => playHover()}
                      style={{
                        background: i18n.language === lang.code ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)') : 'transparent',
                        border: 'none',
                        color: 'inherit',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: '13px',
                        fontWeight: i18n.language === lang.code ? 600 : 400,
                        transition: 'background 0.2s'
                      }}
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button onClick={handleThemeToggle} onMouseEnter={() => playHover()} data-cursor="Click" style={{
            background: 'none', border: 'none', color: 'inherit', cursor: 'pointer',
            display: 'flex', alignItems: 'center', padding: '4px'
          }}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <Link to="/resume" onClick={() => playClick()} onMouseEnter={() => playHover()} data-cursor="Open" style={{
          position: 'relative', background: isDark ? 'var(--bg-white)' : 'var(--ink)', 
          color: isDark ? 'var(--ink)' : 'var(--bg-white)',
          fontSize: '13px', fontWeight: 500, padding: '9px 18px', borderRadius: '999px',
          textDecoration: 'none', transition: 'all 0.3s ease'
        }}>
          {t('nav.resume', 'Resume')}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
