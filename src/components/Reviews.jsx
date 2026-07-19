import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, MessageSquare } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Reviews() {
  const containerRef = useRef(null);

  const reviewsData = [
    {
      author: "Pompi Roy",
      text: "“Trendy styles, great quality, fair price – highly recommend!”",
      source: "Google Review"
    },
    {
      author: "LAX Mon",
      text: "“Shopping here is a wonderful experience because of the helpful and kind staff.”",
      source: "Google Review"
    },
    {
      author: "Raktim Das",
      text: "“Prices are reasonable for the unique stuff they offer.”",
      source: "Google Review"
    }
  ];

  useGSAP(() => {
    // Staggered fade in + lift on scroll
    gsap.fromTo('.review-card',
      { opacity: 0, y: 50, rotateX: 15 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Stagger header entries
    gsap.fromTo('.reviews-header-el',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%'
        }
      }
    );

  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="reviews"
      style={{
        width: '100%',
        padding: '12vh 5%',
        backgroundColor: '#0a0a0a',
        perspective: '1000px', // Crucial for 3D card tilt depth
        position: 'relative'
      }}
    >
      {/* Background Decorative Text (Parallax Ambient Element) */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        fontSize: 'clamp(5rem, 12vw, 10rem)',
        fontWeight: 900,
        color: 'rgba(255, 255, 255, 0.02)',
        fontFamily: 'var(--font-display)',
        lineHeight: 0.8,
        pointerEvents: 'none',
        userSelect: 'none',
        zIndex: 0
      }}>
        FEEDBACK
      </div>

      <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Header Block & Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '4rem',
            alignItems: 'center',
            marginBottom: '6rem'
          }}
          className="reviews-header-container"
        >
          <div>
            <h2 className="reviews-header-el" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#fff', marginBottom: '1.5rem' }}>
              REPUTATION
            </h2>
            <p className="reviews-header-el" style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '550px' }}>
              We take pride in our service. Verified feedback from Google Maps guides our commitment to quality streetwear in Kahilipara, Guwahati.
            </p>
          </div>

          {/* Core Stats Card */}
          <div
            className="reviews-header-el"
            style={{
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--card-border)',
              padding: '2rem',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)' }}>4.97</div>
              <div>
                <div style={{ display: 'flex', color: 'var(--accent)' }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent)" />)}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>4.97 / 5 Google Rating</span>
              </div>
            </div>
            <div style={{ width: '100%', height: '1px', backgroundColor: 'rgba(197, 168, 128, 0.1)' }} />
            <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              <strong>Popular Times:</strong> Mon–Sun. Peak activity at <strong>7:00 PM</strong>. Average customer shopping duration is 10–45 mins.
            </div>
          </div>
        </div>

        {/* 3D Tilt Review Cards Deck */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem'
          }}
        >
          {reviewsData.map((review, idx) => (
            <ReviewCard key={idx} review={review} />
          ))}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .reviews-header-container {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            margin-bottom: 4rem !important;
          }
        }
      `}} />
    </section>
  );
}

// Subcomponent implementing 3D card tilt physical movement
function ReviewCard({ review }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;

    const { left, top, width, height } = el.getBoundingClientRect();
    // Calculate mouse position relative to card center, normalized from -0.5 to 0.5
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    // Apply rotation based on mouse coordinates (rotates around perpendicular axis)
    gsap.to(el, {
      rotateY: x * 15, // tilt left/right
      rotateX: -y * 15, // tilt up/down
      transformPerspective: 1000,
      scale3d: 1.02,
      shadow: '0 25px 50px rgba(0,0,0,0.6)',
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;

    // Smoothly reset transformations back to normal
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      scale3d: 1,
      shadow: '0 10px 30px rgba(0,0,0,0.3)',
      duration: 0.6,
      ease: 'power3.out',
      overwrite: 'auto'
    });
  };

  return (
    <div
      ref={cardRef}
      className="review-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        backgroundColor: 'var(--card-bg)',
        border: '1px solid var(--card-border)',
        borderRadius: '16px',
        padding: '3rem 2.5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '320px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        cursor: 'default',
        transformStyle: 'preserve-3d', // Retains children depth mapping
        transition: 'border-color 0.4s'
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(197, 168, 128, 0.4)'; }}
    >
      {/* Icon and Quote */}
      <div style={{ transform: 'translateZ(30px)' }}> {/* Floating layer */}
        <div style={{ color: 'var(--accent)', marginBottom: '1.8rem' }}>
          <MessageSquare size={32} strokeWidth={1.5} />
        </div>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.15rem',
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.95)',
            fontStyle: 'italic',
            fontWeight: 400
          }}
        >
          {review.text}
        </p>
      </div>

      {/* Author Details */}
      <div
        style={{
          marginTop: '2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transform: 'translateZ(20px)'
        }}
      >
        <div>
          <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-body)', letterSpacing: '0.02em' }}>
            {review.author}
          </h4>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>{review.source}</span>
        </div>
        <div style={{ display: 'flex', color: 'var(--accent)' }}>
          {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="var(--accent)" />)}
        </div>
      </div>
    </div>
  );
}
