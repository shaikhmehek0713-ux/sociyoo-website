import React from 'react';
import { Instagram, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { AGENCY_STATS } from '../data/sociyooData';

export default function AgencyStatsAndCta({ onOpenDm }) {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: '#1E0B09',
        color: '#FFFFFF',
        padding: '72px clamp(20px, 5vw, 72px) 48px',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        {/* Stats Row */}
        <div
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '24px',
            paddingBottom: '56px',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {AGENCY_STATS.map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontSize: 'clamp(2rem, 3.2vw, 2.8rem)',
                  fontWeight: 800,
                  color: '#DFBA8C',
                  letterSpacing: '-0.03em',
                  marginBottom: '4px',
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '4px' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          style={{
            marginTop: '56px',
            padding: 'clamp(28px, 4vw, 52px)',
            borderRadius: '28px',
            background: 'linear-gradient(135deg, #C82315 0%, #8E160B 100%)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '600px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#F7DFC2',
                marginBottom: '12px',
              }}
            >
              <CheckCircle2 size={15} /> Verified @sociyoo Partner
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 3.2vw, 2.7rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                marginBottom: '12px',
              }}
            >
              Ready to make your brand{' '}
              <span className="font-editorial">impossible to scroll past?</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.98rem', lineHeight: 1.6 }}>
              DM us to get started with Instant Reels, Event Management, or a full Digital
              Marketing sprint.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button
              type="button"
              onClick={() => onOpenDm('Full Package')}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#9E170B',
                border: 'none',
                borderRadius: '999px',
                padding: '14px 28px',
                fontSize: '0.92rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              Start a Project <ArrowUpRight size={17} />
            </button>
            <a
              href="https://www.instagram.com/sociyoo"
              target="_blank"
              rel="noreferrer"
              style={{
                backgroundColor: 'rgba(255,255,255,0.14)',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.35)',
                borderRadius: '999px',
                padding: '14px 24px',
                fontSize: '0.92rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Instagram size={17} /> @sociyoo
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer
          style={{
            marginTop: '48px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            fontSize: '0.84rem',
            color: 'rgba(255,255,255,0.62)',
          }}
        >
          <span>
            <strong style={{ color: '#FFFFFF' }}>sociyoo.</strong> — Making brands impossible to
            scroll past.
          </span>
          <span>Digital Marketing · Instant Reels · Events</span>
        </footer>
      </div>
    </section>
  );
}
