import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Instagram, Search } from 'lucide-react';
import { WHAT_WE_DO_CARDS } from '../data/sociyooData';

export function DmModal({ isOpen, initialService, onClose }) {
  const [service, setService] = useState(initialService || 'Instant Reels');
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
    setSubmitted(false);
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        backgroundColor: 'rgba(18, 7, 6, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '480px',
          backgroundColor: '#FFFFFF',
          color: '#1A1110',
          borderRadius: '26px',
          padding: '30px',
          boxShadow: '0 28px 60px rgba(0,0,0,0.35)',
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: '#F5EFEA',
            color: '#1A1110',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {!submitted ? (
          <>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#C82315',
              }}
            >
              DM us to get started
            </span>
            <h3
              style={{
                fontSize: '1.65rem',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                marginTop: '6px',
                marginBottom: '18px',
              }}
            >
              Work with sociyoo<span style={{ color: '#C82315' }}>.</span>
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                  }}
                >
                  Select Service
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Instant Reels', 'Event Management', 'Digital Marketing', 'Full Package'].map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setService(opt)}
                        style={{
                          padding: '7px 14px',
                          borderRadius: '999px',
                          border:
                            service === opt ? 'none' : '1px solid rgba(26, 17, 16, 0.16)',
                          backgroundColor: service === opt ? '#C82315' : '#FAF7F4',
                          color: service === opt ? '#FFFFFF' : '#1A1110',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
              </div>

              <input
                required
                type="text"
                placeholder="Your Name / Brand"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(26, 17, 16, 0.16)',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit',
                }}
              />

              <input
                required
                type="text"
                placeholder="Instagram @handle or Phone"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(26, 17, 16, 0.16)',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit',
                }}
              />

              <textarea
                rows={3}
                placeholder="Tell us about your reel, event, or campaign..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(26, 17, 16, 0.16)',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                }}
              />

              <button
                type="submit"
                style={{
                  marginTop: '4px',
                  backgroundColor: '#C82315',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '13px 22px',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                Send Brief <Send size={16} />
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '16px 8px' }}>
            <CheckCircle2 size={46} color="#C82315" style={{ margin: '0 auto 14px' }} />
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '8px' }}>
              Brief Received!
            </h3>
            <p style={{ color: '#6E5A56', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '20px' }}>
              Thanks <strong>{name}</strong> — we&apos;ve logged your interest in{' '}
              <strong>{service}</strong>. Want an instant reply? Message us directly on Instagram.
            </p>
            <a
              href="https://www.instagram.com/sociyoo"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#1E0B09',
                color: '#FFFFFF',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '0.88rem',
              }}
            >
              <Instagram size={17} /> Open @sociyoo DM
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export function SearchModal({ isOpen, onClose, onSelectSlide }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matches = WHAT_WE_DO_CARDS.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        backgroundColor: 'rgba(18, 7, 6, 0.7)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '80px 20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '520px',
          backgroundColor: '#FFFFFF',
          borderRadius: '22px',
          padding: '20px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            paddingBottom: '12px',
            borderBottom: '1px solid rgba(26,17,16,0.1)',
          }}
        >
          <Search size={18} color="#C82315" />
          <input
            autoFocus
            type="text"
            placeholder="Search Instant Reels, Events, Digital Marketing..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: '0.95rem',
              fontFamily: 'inherit',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#6E5A56',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ marginTop: '12px', display: 'grid', gap: '8px' }}>
          {matches.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectSlide(item.slideIndex);
                onClose();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: '#FAF7F4',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#1A1110' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#6E5A56' }}>{item.description}</div>
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C82315' }}>
                View →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
