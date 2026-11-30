import React, { useState, lazy, Suspense } from 'react';
import './styles/cinematic.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import CinematicCursor from './components/cinematic/CinematicCursor';
import CinematicNav from './components/cinematic/CinematicNav';
import CinematicPreloader from './components/cinematic/CinematicPreloader';
import CinematicScrollProgress from './components/cinematic/CinematicScrollProgress';
import CommandPalette from './components/CommandPalette';

const Home = lazy(() => import('./pages/Home'));
const Contact = lazy(() => import('./pages/Contact'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const Blog = lazy(() => import('./pages/Blog'));
const NotFound = lazy(() => import('./pages/NotFound'));

import './i18n';

const RouteFallback = () => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--black)',
  }}>
    <div style={{
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      border: '2px solid rgba(255,255,255,0.08)',
      borderTopColor: 'var(--accent)',
      animation: 'spin 0.8s linear infinite',
    }} />
  </div>
);

const App = () => {
  const location = useLocation();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <div className="cinematic-grain" aria-hidden="true" />
      {!preloaderDone && <CinematicPreloader onComplete={() => setPreloaderDone(true)} />}
      <CinematicScrollProgress />
      <CinematicCursor />
      <CinematicNav onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette isOpen={paletteOpen} setIsOpen={setPaletteOpen} />
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </>
  );
};

export default App;
