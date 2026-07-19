import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Instagram, Facebook, Compass, ArrowUp } from 'lucide-react';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Footer() {
  const footerRef = useRef(null);
  const bigTitleRef = useRef(null);

  useGSAP(() => {
    // Reveal footer elements
    gsap.fromTo('.footer-animate-el',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%'
        }
      }
    );

    // Expand the background typography scale on enter
    gsap.fromTo(bigTitleRef.current,
      { scale: 0.9, opacity: 0.01 },
      {
        scale: 1,
        opacity: 0.05,
        duration: 1.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true
        }
      }
    );

  }, { scope: footerRef });

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#root', { duration: 1.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      style={{
        backgroundColor: '#050505',
        borderTop: '1px solid rgba(197, 168, 128, 0.1)',
        padding: '10vh 5% 5vh',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Big Typographic Background */}
      <div
        ref={bigTitleRef}
        style={{
          width: '100%',
          textAlign: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 15vw, 12rem)',
          fontWeight: 900,
          color: 'var(--accent)',
          lineHeight: 0.9,
          pointerEvents: 'none',
          userSelect: 'none',
          position: 'absolute',
          bottom: '20vh',
          left: 0,
          opacity: 0.02,
          transformOrigin: 'center center',
          zIndex: 0
        }}
      >
        THE RETRO
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}
      >
        {/* Main Footer Links & Info */}
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr',
            gap: '4rem',
            marginBottom: '8rem',
            textAlign: 'left'
          }}
        >
          {/* Brand Info & Address */}
          <div className="footer-animate-el" style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
            <h3 style={{ color: '#fff', fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>
              THE RETRO <span style={{ color: 'var(--accent)' }}>CLOTHING 1.O</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '350px' }}>
              Discover stylish and affordable fashion. Guwahati’s ultimate premium destination for curated casuals, denim, and select accessories.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-light)', fontSize: '0.9rem', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ color: 'var(--accent)', marginTop: '3px', flexShrink: 0 }} />
                <span>Rajib Nagar, Kahilipara, Guwahati, Assam 781038</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-light)', fontSize: '0.9rem', alignItems: 'center' }}>
                <Phone size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <a href="tel:08822496856" style={{ hover: { color: 'var(--accent)' } }}>088224 96856</a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="footer-animate-el" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h4 style={{ color: '#fff', fontSize: '1rem', letterSpacing: '0.1em' }}>STORE HOURS</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <Clock size={16} style={{ color: 'var(--accent)' }} />
                <span>Open Everyday: 11:00 AM – 9:00 PM</span>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontStyle: 'italic', paddingLeft: '1.8rem' }}>
                *Timings may vary on holidays
              </span>
            </div>
          </div>

          {/* Socials & Direction CTA */}
          <div className="footer-animate-el" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h4 style={{ color: '#fff', fontSize: '1rem', letterSpacing: '0.1em' }}>CONNECT &amp; LOCATE</h4>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              {/* Instagram link */}
              <Magnetic tolerance={0.4}>
                <a
                  href="https://www.instagram.com/the_retro_clothing?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Instagram"
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    backgroundColor: 'rgba(255,255,255,0.02)'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
                >
                  <Instagram size={20} />
                </a>
              </Magnetic>

              {/* Facebook link */}
              <Magnetic tolerance={0.4}>
                <a
                  href="https://www.facebook.com/p/The-Retro-Clothing-61558709780498/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Facebook"
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    backgroundColor: 'rgba(255,255,255,0.02)'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
                >
                  <Facebook size={20} />
                </a>
              </Magnetic>

              {/* Google Maps Directions */}
              <Magnetic tolerance={0.4}>
                <a
                  href="https://maps.google.com/?q=The+Retro+Clothing+1.O+Kahilipara+Guwahati"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get directions on Google Maps"
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    backgroundColor: 'rgba(255,255,255,0.02)'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
                >
                  <Compass size={20} />
                </a>
              </Magnetic>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Follow us on Instagram and Facebook for arrivals, lookbook drops, and special offers.
            </p>
          </div>
        </div>

        {/* Divider line */}
        <div style={{ width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.05)', marginBottom: '2.5rem' }} />

        {/* Sub-footer copyright and Scroll-to-Top */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem',
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}
        >
          <span>&copy; {new Date().getFullYear()} THE RETRO CLOTHING 1.O. All Rights Reserved.</span>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <span>Kahilipara, Guwahati, Assam</span>
            <Magnetic tolerance={0.3}>
              <button
                onClick={scrollToTop}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--accent)',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em'
                }}
              >
                Back To Top <ArrowUp size={14} />
              </button>
            </Magnetic>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            margin-bottom: 5rem !important;
          }
        }
      `}} />
    </footer>
  );
}
