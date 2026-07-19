import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const overlayRef = useRef(null);
  const textLine1Ref = useRef(null);
  const textLine2Ref = useRef(null);
  const textLine3Ref = useRef(null);
  const subtitleRef = useRef(null);
  const badgeRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useGSAP(() => {
    // 1. Entrance Choreography
    const tl = gsap.timeline();

    tl.fromTo(bgRef.current,
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 2.2, ease: 'power4.out' }
    );

    tl.fromTo(overlayRef.current,
      { opacity: 0.8 },
      { opacity: 0.4, duration: 1.8, ease: 'power3.out' },
      '-=1.8'
    );

    // Staggered line reveal from bottom
    tl.fromTo([textLine1Ref.current, textLine2Ref.current, textLine3Ref.current],
      { yPercent: 100, rotate: 2, skewY: 5 },
      { yPercent: 0, rotate: 0, skewY: 0, duration: 1.5, ease: 'power4.out', stagger: 0.15 },
      '-=1.4'
    );

    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 0.8, y: 0, duration: 1.2, ease: 'power3.out' },
      '-=1.0'
    );

    tl.fromTo(badgeRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(1.7)' },
      '-=0.8'
    );

    tl.fromTo(scrollIndicatorRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.6'
    );

    // 2. Scroll Parallax Animations
    // Background parallax (slower scrolling)
    gsap.to(bgRef.current, {
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      yPercent: 15,
      scale: 1.1,
      ease: 'none'
    });

    // Content parallax (faster upward movement)
    gsap.to('.hero-parallax-content', {
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      yPercent: -15,
      ease: 'none'
    });

    // Badge parallax (rotates and moves differently)
    gsap.to(badgeRef.current, {
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      yPercent: -35,
      rotate: 45,
      ease: 'none'
    });

  }, { scope: heroRef });

  const scrollExplore = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#story', { offset: -80, duration: 1.5 });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0a0a'
      }}
    >
      {/* Background Image Layer */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url("/images/hero.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transformOrigin: 'center center',
          opacity: 0,
          zIndex: 1
        }}
      />

      {/* Dark Overlay Layer */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#0a0a0a',
          opacity: 0.5,
          zIndex: 2
        }}
      />

      {/* Hero Content (Foreground Layer) */}
      <div
        className="hero-parallax-content"
        style={{
          position: 'relative',
          zIndex: 3,
          width: '90%',
          maxWidth: '1200px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        {/* Floating Badge */}
        <div
          ref={badgeRef}
          style={{
            border: '1px solid var(--accent)',
            borderRadius: '50%',
            width: '80px',
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            marginBottom: '2rem',
            transform: 'rotate(-15deg)',
            backgroundColor: 'rgba(10, 10, 10, 0.7)',
            backdropFilter: 'blur(5px)',
            opacity: 0
          }}
        >
          <span style={{ fontSize: '0.6rem', color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase' }}>Est.</span>
          <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 800 }}>2026</span>
        </div>

        {/* Cinematic Split Typography */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="line-mask">
            <h1
              ref={textLine1Ref}
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
                color: '#fff',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                textShadow: '0 4px 20px rgba(0,0,0,0.4)',
                transform: 'translateY(100%)'
              }}
            >
              CURATING THE
            </h1>
          </div>
          <div className="line-mask">
            <h1
              ref={textLine2Ref}
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
                color: 'var(--accent)',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                textShadow: '0 4px 20px rgba(0,0,0,0.4)',
                transform: 'translateY(100%)'
              }}
            >
              FUTURE OF
            </h1>
          </div>
          <div className="line-mask">
            <h1
              ref={textLine3Ref}
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
                color: '#fff',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                textShadow: '0 4px 20px rgba(0,0,0,0.4)',
                transform: 'translateY(100%)'
              }}
            >
              VINTAGE SOUL
            </h1>
          </div>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 2vw, 1.25rem)',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.7)',
            maxWidth: '600px',
            lineHeight: 1.6,
            marginBottom: '3rem',
            opacity: 0
          }}
        >
          High-end street fashion, classic denim, retro corduroys, and curated accessories for men and women in Guwahati, Assam.
        </p>
      </div>

      {/* Floating Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer',
          opacity: 0
        }}
        onClick={scrollExplore}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'rgba(255, 255, 255, 0.5)'
          }}
        >
          Scroll to explore
        </span>
        <Magnetic tolerance={0.4}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent)',
              backgroundColor: 'rgba(10, 10, 10, 0.5)',
              backdropFilter: 'blur(5px)',
              animation: 'bounce 2s infinite'
            }}
          >
            <ArrowDown size={16} />
          </div>
        </Magnetic>
      </div>

      {/* CSS Bounce Animation Injection */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-8px); }
          60% { transform: translateY(-4px); }
        }
      `}} />
    </section>
  );
}
