import React, { useState } from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { HIGHLIGHTS_WORK } from '../data/sociyooData';

const CATEGORIES = ['All', 'Instant Reels', 'Events', 'Digital Marketing', 'Happy Faces'];

export default function HighlightsSection({ onOpenDm }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? HIGHLIGHTS_WORK
      : HIGHLIGHTS_WORK.filter((item) => item.category === activeCategory);

  return (
    <section
      id="work"
      style={{
        backgroundColor: '#FAF6F2',
        padding: '76px clamp(20px, 5vw, 72px)',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '20px',
            marginBottom: '36px',
          }}
        >
          <div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#C82315',
                marginBottom: '10px',
              }}
            >
              <Sparkles size={14} /> @sociyoo Highlights
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: '#1A1110',
              }}
            >
              Campaigns &amp; <span className="font-editorial">Happy Faces</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '999px',
                    border: active ? 'none' : '1px solid rgba(26, 17, 16, 0.14)',
                    backgroundColor: active ? '#C82315' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#1A1110',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div
          className="highlights-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '22px',
          }}
        >
          {filtered.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '22px',
                padding: '26px',
                border: '1px solid rgba(26, 17, 16, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '18px',
                transition: 'transform 0.22s ease, box-shadow 0.22s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 18px 36px rgba(26, 17, 16, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '5px 12px',
                      borderRadius: '999px',
                      backgroundColor: '#FAF2EC',
                      color: '#C82315',
                    }}
                  >
                    {item.category}
                  </span>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: '#1A1110',
                    }}
                  >
                    {item.metric}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#1A1110',
                    marginBottom: '8px',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: '#6E5A56' }}>
                  {item.summary}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(26, 17, 16, 0.07)',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#8C7671' }}>
                  {item.client}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenDm(item.category)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#C82315',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  Book similar <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
