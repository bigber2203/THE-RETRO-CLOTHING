import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const progressBarRef = useRef(null);
  const [count, setCount] = useState(0);

  useGSAP(() => {
    // Prevent scrolling while loading
    document.documentElement.classList.add('lenis-stopped');

    const tl = gsap.timeline({
      onComplete: () => {
        // Trigger exit animations
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1.4,
          ease: 'power4.inOut',
          onComplete: () => {
            document.documentElement.classList.remove('lenis-stopped');
            if (onComplete) onComplete();
          }
        });
      }
    });

    // Animate individual components
    tl.fromTo(titleRef.current, 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.2 }
    );

    tl.fromTo(subtitleRef.current,
      { opacity: 0, letterSpacing: '0.1em' },
      { opacity: 0.7, letterSpacing: '0.3em', duration: 1, ease: 'power3.out' },
      '-=0.7'
    );

    // Animate percentage count-up
    const countObj = { value: 0 };
    tl.to(countObj, {
      value: 100,
      duration: 2.2,
      ease: 'power3.inOut',
      onUpdate: () => {
        const currentCount = Math.floor(countObj.value);
        setCount(currentCount);
        if (counterRef.current) {
          counterRef.current.innerText = currentCount.toString().padStart(3, '0');
        }
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${currentCount}%`;
        }
      }
    }, '-=0.5');

    // Slide up text elements just before closing preloader
    tl.to([titleRef.current, subtitleRef.current, counterRef.current.parentNode], {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power4.in',
      stagger: 0.1
    }, '+=0.2');

  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: '#0a0a0a',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#e5e5e5',
        overflow: 'hidden'
      }}
    >
      <div style={{ textAlign: 'center', position: 'relative', width: '80%', maxWidth: '600px' }}>
        <h1
          ref={titleRef}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 'clamp(2rem, 5vw, 4.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: '0.5rem',
            color: '#f5f5f5',
            opacity: 0
          }}
        >
          THE RETRO CLOTHING
        </h1>
        <p
          ref={subtitleRef}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: '0.8rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '2rem',
            opacity: 0
          }}
        >
          Guwahati • Assam
        </p>

        {/* Counter Display */}
        <div style={{ overflow: 'hidden', height: '1.2em', marginBottom: '1rem' }}>
          <div style={{
            fontFamily: 'monospace',
            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
            fontWeight: 400,
            opacity: 0.5
          }}>
            LOADING : <span ref={counterRef}>000</span>%
          </div>
        </div>

        {/* Custom Progress Bar */}
        <div style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          position: 'relative'
        }}>
          <div
            ref={progressBarRef}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              width: '0%',
              backgroundColor: 'var(--accent)',
              boxShadow: '0 0 10px rgba(197, 168, 128, 0.5)'
            }}
          />
        </div>
      </div>
    </div>
  );
}
