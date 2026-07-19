import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Story() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const imageRef = useRef(null);
  
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);

  useGSAP(() => {
    // We pin the container during scrolling
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=200%', // Scroll depth for pinning
        scrub: 1,
        pin: true,
        anticipatePin: 1
      }
    });

    // 1. Initial clip-path image reveal
    tl.fromTo(imageWrapperRef.current,
      {
        clipPath: 'inset(25% 25% 25% 25% round 20px)',
        scale: 0.9
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        scale: 1,
        duration: 1.5,
        ease: 'power3.inOut'
      }
    );

    // Parallax zoom of the image inside the frame
    tl.fromTo(imageRef.current,
      { scale: 1.2 },
      { scale: 1, duration: 1.5, ease: 'power3.inOut' },
      '<' // Sync with the mask expansion
    );

    // 2. Paragraph reveals (blur -> sharp -> blur/fade out)
    // Paragraph 1 Active
    tl.fromTo(text1Ref.current,
      { filter: 'blur(10px)', opacity: 0.1, y: 30 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
      '+=0.2'
    );

    // Paragraph 1 Dim & Paragraph 2 Active
    tl.to(text1Ref.current, { filter: 'blur(4px)', opacity: 0.25, y: -10, duration: 0.8, ease: 'power2.inOut' })
      .fromTo(text2Ref.current,
        { filter: 'blur(10px)', opacity: 0.1, y: 30 },
        { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
        '-=0.4'
      );

    // Paragraph 2 Dim & Paragraph 3 Active
    tl.to(text2Ref.current, { filter: 'blur(4px)', opacity: 0.25, y: -10, duration: 0.8, ease: 'power2.inOut' })
      .fromTo(text3Ref.current,
        { filter: 'blur(10px)', opacity: 0.1, y: 30 },
        { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
        '-=0.4'
      );

    // Final clean up hold
    tl.to({}, { duration: 0.5 }); // Add spacer delay at the end

  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="story"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: '#0a0a0a',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <div
        ref={containerRef}
        className="story-grid"
        style={{
          width: '90%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '8%',
          alignItems: 'center',
          height: '80%'
        }}
      >
        {/* Left Side: Brand Narrative Text Blocks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', position: 'relative' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              color: 'var(--accent)',
              letterSpacing: '0.2em',
              fontWeight: 700,
              textTransform: 'uppercase'
            }}
          >
            OUR SOUL &amp; VISION
          </h2>

          <div style={{ position: 'relative', minHeight: '350px' }}>
            {/* Paragraph 1 */}
            <p
              ref={text1Ref}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.85rem)',
                fontWeight: 500,
                color: '#fff',
                lineHeight: 1.5,
                opacity: 0.1,
                filter: 'blur(5px)',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%'
              }}
            >
              Established in Guwahati, Assam, <span style={{ color: 'var(--accent)' }}>THE RETRO CLOTHING 1.O</span> was born to merge vintage nostalgia with the energy of modern street fashion.
            </p>

            {/* Paragraph 2 */}
            <p
              ref={text2Ref}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.85rem)',
                fontWeight: 500,
                color: '#fff',
                lineHeight: 1.5,
                opacity: 0.1,
                filter: 'blur(5px)',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%'
              }}
            >
              We handpick premium, high-quality corduroys, heavy-knit sweaters, tailored outerwear, and unique accessories designed to amplify your authentic personality.
            </p>

            {/* Paragraph 3 */}
            <p
              ref={text3Ref}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.85rem)',
                fontWeight: 500,
                color: '#fff',
                lineHeight: 1.5,
                opacity: 0.1,
                filter: 'blur(5px)',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%'
              }}
            >
              Whether you seek relaxed casual coordinates, sharp styles, or that perfect statement vintage piece, we make premium fashion accessible.
            </p>
          </div>
        </div>

        {/* Right Side: Mask Reveal Image Panel */}
        <div
          ref={imageWrapperRef}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            minHeight: '400px',
            backgroundColor: '#161616',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
          }}
        >
          <img
            ref={imageRef}
            src="/images/story.png"
            alt="Retro Clothing Details"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
          {/* Subtle overlay */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, transparent, rgba(10,10,10,0.3))'
          }} />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .story-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            height: 90% !important;
          }
          
          /* Adjust absolute positions of text on mobile to avoid overlap */
          .story-grid p {
            position: relative !important;
            margin-bottom: 1.5rem !important;
            font-size: 1.2rem !important;
          }
          
          .story-grid div {
            min-height: auto !important;
          }
        }
      `}} />
    </section>
  );
}
