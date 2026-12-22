import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Zap, ArrowUpRight } from 'lucide-react';

export default function HeroCarousel({
  slides,
  activeIndex,
  onPrev,
  onNext,
  onSelect,
  onOpenDm,
}) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const slide = slides[activeIndex];
  const { theme } = slide;

  const prevSlide = slides[(activeIndex - 1 + slides.length) % slides.length];
  const nextSlide = slides[(activeIndex + 1) % slides.length];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setMouseOffset({ x, y });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      style={{
        position: 'relative',
        minHeight: '85vh',
        width: '100%',
        background: theme.bgGradient,
        color: theme.text,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        transition: 'background 0.65s cubic-bezier(0.22, 1, 0.36, 1), color 0.5s ease',
        paddingTop: '96px',
        paddingBottom: '68px',
      }}
    >
      {/* Left Flanking Blurred Preview Card (Depth-of-Field like reference) */}
      <div
        className="flanking-preview"
        onClick={onPrev}
        title={`Previous: ${prevSlide.eyebrow}`}
        style={{
          position: 'absolute',
          left: '-75px',
          top: '50%',
          transform: `translateY(-50%) translate3d(${mouseOffset.x * -0.4}px, ${mouseOffset.y * -0.4}px, 0) rotate(-6deg)`,
          width: '150px',
          height: '210px',
          borderRadius: '22px',
          overflow: 'hidden',
          opacity: 0.42,
          filter: 'blur(2.5px)',
          cursor: 'pointer',
          transition: 'opacity 0.3s ease, transform 0.35s ease',
          boxShadow: '0 24px 45px rgba(0,0,0,0.28)',
          zIndex: 5,
        }}
      >
        <img
          src={prevSlide.image}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Right Flanking Blurred Preview Card */}
      <div
        className="flanking-preview"
        onClick={onNext}
        title={`Next: ${nextSlide.eyebrow}`}
        style={{
          position: 'absolute',
          right: '-75px',
          top: '50%',
          transform: `translateY(-50%) translate3d(${mouseOffset.x * -0.4}px, ${mouseOffset.y * -0.4}px, 0) rotate(6deg)`,
          width: '150px',
          height: '210px',
          borderRadius: '22px',
          overflow: 'hidden',
          opacity: 0.42,
          filter: 'blur(2.5px)',
          cursor: 'pointer',
          transition: 'opacity 0.3s ease, transform 0.35s ease',
          boxShadow: '0 24px 45px rgba(0,0,0,0.28)',
          zIndex: 5,
        }}
      >
        <img
          src={nextSlide.image}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Main Container */}
      <div
        className="hero-grid"
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '0 clamp(24px, 5vw, 72px)',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 1fr)',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        {/* Left Column: Eyebrow Pill, Stacked Display Headline, Subcopy, Pill CTAs */}
        <div key={slide.id} className="animate-slide-reveal">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 16px',
              borderRadius: '999px',
              backgroundColor: theme.pillBg,
              border: `1px solid ${theme.pillBorder}`,
              color: theme.pillText,
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '22px',
            }}
          >
            <Zap size={13} />
            {slide.eyebrow}
          </span>

          <h1
            style={{
              fontSize: 'clamp(2.75rem, 5.4vw, 4.75rem)',
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: '-0.035em',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ display: 'block' }}>{slide.headlineLine1}</span>
            <span style={{ display: 'block' }}>{slide.headlineLine2}</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.95rem, 1.15vw, 1.06rem)',
              lineHeight: 1.65,
              color: theme.subtext,
              maxWidth: '460px',
              marginBottom: '30px',
            }}
          >
            {slide.description}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button
              type="button"
              onClick={() => onOpenDm(slide.eyebrow)}
              style={{
                backgroundColor: theme.primaryBtnBg,
                color: theme.primaryBtnText,
                border: 'none',
                borderRadius: '999px',
                padding: '13px 28px',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 12px 28px rgba(0,0,0,0.18)',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {slide.primaryCta}
              <ArrowUpRight size={16} />
            </button>

            <a
              href="#services"
              style={{
                backgroundColor: 'transparent',
                color: theme.secondaryBtnText,
                border: `1.5px solid ${theme.secondaryBtnBorder}`,
                borderRadius: '999px',
                padding: '12px 26px',
                fontSize: '0.9rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                transition: 'background-color 0.2s ease',
              }}
            >
              {slide.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right Column: Floating 3D-Style Studio Visual */}
        <div
          key={`img-${slide.id}`}
          className="animate-visual-reveal"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            className="animate-float-slow"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '490px',
              aspectRatio: '1 / 1',
              borderRadius: '32px',
              overflow: 'hidden',
              transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
              transition: 'transform 0.25s ease-out',
              boxShadow: theme.isLight
                ? '0 32px 64px rgba(36, 16, 13, 0.16)'
                : '0 32px 72px rgba(0, 0, 0, 0.45)',
            }}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          {/* Floating Status Pill */}
          <div
            className="animate-float-reverse"
            style={{
              position: 'absolute',
              bottom: '22px',
              right: '8%',
              padding: '10px 18px',
              borderRadius: '999px',
              background: theme.isLight ? '#24100D' : 'rgba(255, 255, 255, 0.94)',
              color: theme.isLight ? '#FFFFFF' : '#1E0B09',
              fontSize: '0.8rem',
              fontWeight: 700,
              boxShadow: '0 14px 30px rgba(0,0,0,0.22)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#C82315',
                display: 'inline-block',
              }}
            />
            {slide.floatingTag}
          </div>
        </div>
      </div>

      {/* Circular White Edge Arrow Controls */}
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous slide"
        style={{
          position: 'absolute',
          left: 'clamp(12px, 2vw, 28px)',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 25,
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          color: '#1E0B09',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 10px 24px rgba(0,0,0,0.2)',
          transition: 'transform 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(-50%) scale(1)')}
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next slide"
        style={{
          position: 'absolute',
          right: 'clamp(12px, 2vw, 28px)',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 25,
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          color: '#1E0B09',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 10px 24px rgba(0,0,0,0.2)',
          transition: 'transform 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(-50%) scale(1)')}
      >
        <ChevronRight size={20} />
      </button>

      {/* Bottom 4 Horizontal Dash Pagination Indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '26px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 25,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        {slides.map((s, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`Go to slide ${idx + 1}: ${s.eyebrow}`}
              style={{
                width: isActive ? '34px' : '18px',
                height: '4px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: isActive ? theme.indicatorActive : theme.indicatorInactive,
                cursor: 'pointer',
                transition: 'all 0.35s ease',
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
