import React, { useState } from 'react';
import { Search, ChevronDown, Instagram, Menu, X } from 'lucide-react';

export default function Navbar({ theme, onSelectSlide, onOpenDm, onOpenSearch }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const linkStyle = {
    color: theme.text,
    opacity: 0.88,
  };

  return (
    <header
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        padding: '22px clamp(20px, 4vw, 56px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'color 0.5s ease',
      }}
    >
      {/* Left: Brand Wordmark */}
      <a
        href="#top"
        style={{
          textDecoration: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span
          style={{
            fontSize: 'clamp(1.5rem, 2.2vw, 1.85rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            color: theme.isLight ? '#C82315' : '#FFFFFF',
            transition: 'color 0.5s ease',
          }}
        >
          sociyoo
          <span style={{ color: theme.accentDot }}>.</span>
        </span>
      </a>

      {/* Center: Horizontal Navigation */}
      <nav
        className="desktop-nav"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          fontSize: '0.92rem',
          fontWeight: 500,
        }}
      >
        <a href="#top" style={{ ...linkStyle, textDecoration: 'none' }}>
          Home
        </a>

        <div
          style={{ position: 'relative' }}
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          <button
            type="button"
            onClick={() => setServicesOpen((prev) => !prev)}
            style={{
              ...linkStyle,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              font: 'inherit',
            }}
          >
            Services <ChevronDown size={14} />
          </button>

          {servicesOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: '-12px',
                paddingTop: '10px',
                minWidth: '210px',
              }}
            >
              <div
                style={{
                  background: '#FFFFFF',
                  color: '#1A1110',
                  borderRadius: '16px',
                  padding: '8px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.18)',
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                {[
                  { label: 'Instant Reels', slide: 1 },
                  { label: 'Event Management', slide: 2 },
                  { label: 'Digital Marketing', slide: 3 },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onSelectSlide(item.slide);
                      setServicesOpen(false);
                    }}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'transparent',
                      color: '#1A1110',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#F7EFEA')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <a href="#work" style={{ ...linkStyle, textDecoration: 'none' }}>
          Highlights
        </a>

        <a href="#contact" style={{ ...linkStyle, textDecoration: 'none' }}>
          Contact
        </a>
      </nav>

      {/* Right: Utility Icons & Pill CTA */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search services"
          style={{
            background: 'none',
            border: 'none',
            color: theme.text,
            cursor: 'pointer',
            padding: '6px',
            display: 'inline-flex',
            alignItems: 'center',
            opacity: 0.9,
          }}
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          onClick={() => onOpenDm('Digital Marketing')}
          style={{
            backgroundColor: theme.navBtnBg,
            color: theme.navBtnText,
            border: 'none',
            borderRadius: '999px',
            padding: '9px 20px',
            fontSize: '0.85rem',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.35s ease',
            boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
          }}
        >
          DM Us
        </button>

        <a
          href="https://www.instagram.com/sociyoo"
          target="_blank"
          rel="noreferrer"
          aria-label="sociyoo on Instagram"
          style={{
            color: theme.text,
            opacity: 0.9,
            display: 'inline-flex',
            alignItems: 'center',
            padding: '4px',
          }}
        >
          <Instagram size={19} />
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: theme.text,
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(20, 8, 7, 0.96)',
            zIndex: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            color: '#FFFFFF',
          }}
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
            }}
          >
            <X size={28} />
          </button>
          {[
            { label: 'Home', href: '#top' },
            { label: 'What We Do', href: '#services' },
            { label: 'Highlights', href: '#work' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: '#FFFFFF',
                textDecoration: 'none',
                fontSize: '1.5rem',
                fontWeight: 700,
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
