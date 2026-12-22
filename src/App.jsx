import React, { useState, useEffect, useCallback } from 'react';
import { MessageCircle } from 'lucide-react';
import { HERO_SLIDES } from './data/sociyooData';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import WhatWeDoStrip from './components/WhatWeDoStrip';
import HighlightsSection from './components/HighlightsSection';
import AgencyStatsAndCta from './components/AgencyStatsAndCta';
import { DmModal, SearchModal } from './components/DmModal';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dmOpen, setDmOpen] = useState(false);
  const [dmService, setDmService] = useState('Instant Reels');
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Auto-advance hero slides smoothly every 6 seconds
  useEffect(() => {
    if (dmOpen || searchOpen) return;
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, [handleNext, dmOpen, searchOpen]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const openDm = (serviceName) => {
    setDmService(serviceName || 'Instant Reels');
    setDmOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: left;
            padding-top: 20px !important;
          }
          .cards-strip-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .highlights-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .flanking-preview {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: inline-flex !important;
          }
          .cards-strip-grid,
          .highlights-grid,
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <Navbar
        theme={HERO_SLIDES[activeIndex].theme}
        onSelectSlide={setActiveIndex}
        onOpenDm={openDm}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        <HeroCarousel
          slides={HERO_SLIDES}
          activeIndex={activeIndex}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelect={setActiveIndex}
          onOpenDm={openDm}
        />

        <WhatWeDoStrip onSelectSlide={setActiveIndex} />

        <HighlightsSection onOpenDm={openDm} />

        <AgencyStatsAndCta onOpenDm={openDm} />
      </main>

      {/* Floating Circular Chat/DM Button in Bottom-Right (matching reference) */}
      <button
        type="button"
        onClick={() => openDm(HERO_SLIDES[activeIndex].eyebrow)}
        aria-label="Open DM chat"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 50,
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          backgroundColor: '#1E0B09',
          color: '#FFFFFF',
          border: '2px solid rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 14px 32px rgba(0,0,0,0.28)',
          transition: 'transform 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <MessageCircle size={22} />
      </button>

      <DmModal
        isOpen={dmOpen}
        initialService={dmService}
        onClose={() => setDmOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSlide={setActiveIndex}
      />
    </div>
  );
}
