import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Magnetic from './Magnetic';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Lookbook() {
  const sectionRef = useRef(null);
  const colLeftRef = useRef(null);
  const colRightRef = useRef(null);

  useGSAP(() => {
    // Left column moves upwards relative to scroll
    gsap.fromTo(colLeftRef.current,
      { y: 80 },
      {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // Right column moves downwards relative to scroll
    gsap.fromTo(colRightRef.current,
      { y: -80 },
      {
        y: 80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // Stagger reveal text header on enter
    gsap.fromTo('.lookbook-header-el',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

  }, { scope: sectionRef });

  const collections = {
    left: [
      {
        title: "Men's Collection",
        tag: "Timeless Streetwear",
        image: "/images/men.png",
        aspect: "0.85 / 1"
      }
    ],
    right: [
      {
        title: "Women's Collection",
        tag: "Editorial Retro",
        image: "/images/women.png",
        aspect: "0.85 / 1"
      },
      {
        title: "Curated Accessories",
        tag: "Vintage Accents",
        image: "/images/accessories.png",
        aspect: "1.25 / 1"
      }
    ]
  };

  return (
    <section
      ref={sectionRef}
      id="collections"
      style={{
        position: 'relative',
        width: '100%',
        padding: '10vh 5%',
        backgroundColor: '#0a0a0a',
        overflow: 'hidden'
      }}
    >
      {/* Section Header */}
      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto 6rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '2rem'
        }}
      >
        <div>
          <h2
            className="lookbook-header-el"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: '#fff',
              marginBottom: '1rem'
            }}
          >
            THE LOOKBOOK
          </h2>
          <p
            className="lookbook-header-el"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
              fontSize: '1rem',
              maxWidth: '500px'
            }}
          >
            A visual curation of our timeless silhouettes, retro textures, and modern attitude. Built for the bold and nostalgic.
          </p>
        </div>
        <div className="lookbook-header-el">
          <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Guwahati's Style Hub • Since 2026
          </span>
        </div>
      </div>

      {/* Parallax Grid Columns */}
      <div
        className="lookbook-grid"
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8%',
          alignItems: 'start'
        }}
      >
        {/* Left Column (Scrolls UP) */}
        <div
          ref={colLeftRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '6rem'
          }}
        >
          {collections.left.map((item, index) => (
            <LookbookCard key={index} item={item} />
          ))}
        </div>

        {/* Right Column (Scrolls DOWN) */}
        <div
          ref={colRightRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '6rem',
            paddingTop: '6rem' // Off-set to create asymmetry
          }}
        >
          {collections.right.map((item, index) => (
            <LookbookCard key={index} item={item} />
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .lookbook-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          /* Reset parallax offsets on mobile for better accessibility */
          div[style*="colLeftRef"], div[style*="colRightRef"] {
            transform: none !important;
            padding-top: 0 !important;
          }
        }
      `}} />
    </section>
  );
}

// Inner Component for Card to manage Hover States cleanly
function LookbookCard({ item }) {
  const imageRef = useRef(null);
  const cardRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(imageRef.current, { scale: 1.08, duration: 0.8, ease: 'power3.out' });
  };

  const handleMouseLeave = () => {
    gsap.to(imageRef.current, { scale: 1, duration: 0.8, ease: 'power3.out' });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        cursor: 'pointer'
      }}
    >
      {/* Image Container with Mask/Clipping behavior */}
      <div
        style={{
          width: '100%',
          aspectRatio: item.aspect,
          overflow: 'hidden',
          backgroundColor: '#161616',
          position: 'relative',
          boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4)'
        }}
      >
        <img
          ref={imageRef}
          src={item.image}
          alt={item.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.8s var(--ease-expo)'
          }}
        />
        {/* Hover overlay brightness adjustment */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, transparent 60%, rgba(10, 10, 10, 0.8))',
            pointerEvents: 'none'
          }}
        />
      </div>

      {/* Text Info Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '0 5px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {item.tag}
          </span>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginTop: '0.2rem' }}>{item.title}</h3>
        </div>
        <Magnetic tolerance={0.4}>
          <div
            style={{
              width: '45px',
              height: '45px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              backgroundColor: 'rgba(255,255,255,0.02)',
              transition: 'background-color 0.3s, border-color 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)';
              e.currentTarget.style.backgroundColor = 'var(--accent)';
              e.currentTarget.style.color = '#0a0a0a';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
              e.currentTarget.style.color = '#fff';
            }}
          >
            <ArrowUpRight size={18} />
          </div>
        </Magnetic>
      </div>
    </div>
  );
}
