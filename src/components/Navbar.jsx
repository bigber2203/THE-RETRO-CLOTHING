import React, { useState, useEffect } from 'react';
import Magnetic from './Magnetic';
import { PhoneCall, Instagram, Facebook, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const navLinks = [
    { label: 'Story', target: '#story' },
    { label: 'Collections', target: '#collections' },
    { label: 'Reviews', target: '#reviews' },
    { label: 'Contact', target: '#footer' }
  ];

  // Window resize handler for mobile responsiveness
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 850;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false); // Close drawer if resizing back to desktop
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('lenis-stopped');
    } else {
      // Only remove if preloader isn't running (though preloader has ended at this stage)
      document.documentElement.classList.remove('lenis-stopped');
    }
  }, [isOpen]);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile drawer if open
    
    if (window.lenis) {
      window.lenis.scrollTo(target, {
        offset: -80,
        duration: 1.5,
        ease: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) // Premium easeOutExpo
      });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="glassmorphism"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '80px',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 5%'
      }}
    >
      {/* Brand Logo */}
      <a
        href="#"
        onClick={(e) => handleNavClick(e, '#root')}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          fontWeight: 800,
          color: '#f5f5f5',
          letterSpacing: '-0.02em',
          display: 'flex',
          alignItems: 'center',
          gap: '0.2rem',
          zIndex: 1002
        }}
      >
        THE RETRO <span style={{ color: 'var(--accent)' }}>CLOTHING 1.O</span>
      </a>

      {/* DESKTOP NAVIGATION LAYOUT */}
      {!isMobile ? (
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <ul
            style={{
              display: 'flex',
              gap: '2.5rem',
              listStyle: 'none',
              alignItems: 'center'
            }}
          >
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.target}
                  onClick={(e) => handleNavClick(e, link.target)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'rgba(245, 245, 245, 0.7)',
                    position: 'relative',
                    padding: '5px 0',
                    transition: 'color 0.3s var(--ease-expo)'
                  }}
                  onMouseEnter={(e) => { e.target.style.color = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.target.style.color = 'rgba(245, 245, 245, 0.7)'; }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div style={{ width: '1px', height: '20px', backgroundColor: 'rgba(255, 255, 255, 0.1)', margin: '0 0.5rem' }} />

          {/* Social Icons row (Desktop) */}
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
            <Magnetic tolerance={0.4}>
              <a
                href="https://www.instagram.com/the_retro_clothing?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram"
                style={{
                  color: 'rgba(245, 245, 245, 0.7)',
                  display: 'flex',
                  transition: 'color 0.3s, transform 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245, 245, 245, 0.7)'; }}
              >
                <Instagram size={18} />
              </a>
            </Magnetic>
            
            <Magnetic tolerance={0.4}>
              <a
                href="https://www.facebook.com/p/The-Retro-Clothing-61558709780498/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Facebook"
                style={{
                  color: 'rgba(245, 245, 245, 0.7)',
                  display: 'flex',
                  transition: 'color 0.3s, transform 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245, 245, 245, 0.7)'; }}
              >
                <Facebook size={18} />
              </a>
            </Magnetic>
          </div>

          {/* Magnetic CTA Button */}
          <Magnetic tolerance={0.25}>
            <a
              href="tel:08822496856"
              className="btn-magnetic"
              style={{
                padding: '0.6rem 1.4rem',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                borderRadius: '20px'
              }}
            >
              <PhoneCall size={14} />
              <span>Call Now</span>
            </a>
          </Magnetic>
        </nav>
      ) : (
        /* MOBILE TRIGGER BUTTON */
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          style={{
            zIndex: 1002,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backgroundColor: 'rgba(10, 10, 10, 0.5)',
            backdropFilter: 'blur(5px)'
          }}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      )}

      {/* MOBILE FULL-SCREEN MENU DRAWER */}
      {isMobile && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(10, 10, 10, 0.98)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            zIndex: 1001,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '10% 5%',
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            boxSizing: 'border-box'
          }}
        >
          {/* Large Editorial Nav Links */}
          <nav style={{ marginBottom: '4rem', width: '100%', textAlign: 'center' }}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.target}
                    onClick={(e) => handleNavClick(e, link.target)}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: '#fff',
                      letterSpacing: '0.05em',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => { e.target.style.color = 'var(--accent)'; }}
                    onMouseLeave={(e) => { e.target.style.color = '#fff'; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links Row (Mobile Drawer) */}
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '3rem' }}>
            <a
              href="https://www.instagram.com/the_retro_clothing?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram"
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(255,255,255,0.02)'
              }}
            >
              <Instagram size={22} />
            </a>

            <a
              href="https://www.facebook.com/p/The-Retro-Clothing-61558709780498/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Facebook"
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(255,255,255,0.02)'
              }}
            >
              <Facebook size={22} />
            </a>
          </div>

          {/* Call CTA in Mobile Drawer */}
          <a
            href="tel:08822496856"
            className="btn-magnetic"
            style={{
              padding: '0.8rem 2.2rem',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              borderRadius: '25px',
              borderColor: 'var(--accent)'
            }}
          >
            <PhoneCall size={16} />
            <span>Call Now</span>
          </a>
        </div>
      )}
    </header>
  );
}
