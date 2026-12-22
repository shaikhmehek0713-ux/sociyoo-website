import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WHAT_WE_DO_CARDS } from '../data/sociyooData';

export default function WhatWeDoStrip({ onSelectSlide }) {
  return (
    <section
      id="services"
      style={{
        backgroundColor: '#FFFFFF',
        color: '#1A1110',
        padding: '54px clamp(20px, 5vw, 72px) 64px',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        {/* Centered Header matching reference "Queet Coffees" strip */}
        <div style={{ textAlign: 'center', marginBottom: '38px' }}>
          <h2
            style={{
              fontSize: 'clamp(1.6rem, 2.6vw, 2.25rem)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: '#1A1110',
              marginBottom: '8px',
            }}
          >
            What We Do
          </h2>
          <div
            style={{
              width: '52px',
              height: '3px',
              backgroundColor: '#C82315',
              margin: '0 auto 10px',
              borderRadius: '999px',
            }}
          />
          <p style={{ color: '#6E5A56', fontSize: '0.94rem', fontWeight: 500 }}>
            Digital Marketing · Instant Reels · Events
          </p>
        </div>

        {/* 4 Rounded Visual Cards with Upper-Right Floating White Pill Tag */}
        <div
          className="cards-strip-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '22px',
          }}
        >
          {WHAT_WE_DO_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                onSelectSlide(card.slideIndex);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                textAlign: 'left',
                border: '1px solid rgba(26, 17, 16, 0.08)',
                borderRadius: '22px',
                overflow: 'hidden',
                backgroundColor: '#FAF7F4',
                cursor: 'pointer',
                padding: 0,
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 22px 42px rgba(26, 17, 16, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ position: 'relative', height: '185px', backgroundColor: card.bg }}>
                <img
                  src={card.image}
                  alt={card.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                {/* Floating White Pill Tag in Upper-Right Corner */}
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    backgroundColor: '#FFFFFF',
                    color: '#1A1110',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    padding: '5px 12px',
                    borderRadius: '999px',
                    boxShadow: '0 6px 14px rgba(0,0,0,0.14)',
                  }}
                >
                  {card.tag}
                </span>
              </div>

              <div style={{ padding: '18px 20px 20px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '6px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#C82315',
                    }}
                  >
                    {card.eyebrow}
                  </span>
                  <ArrowUpRight size={15} color="#6E5A56" />
                </div>
                <h3
                  className="font-editorial"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 600,
                    color: '#1A1110',
                    marginBottom: '6px',
                  }}
                >
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.86rem', lineHeight: 1.5, color: '#6E5A56' }}>
                  {card.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
