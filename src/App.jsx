import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import Custom Components
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Lookbook from './components/Lookbook';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

// Register GSAP ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium easeOutExpo curve
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1.0,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false
    });

    // Make lenis globally accessible for components (like Navbar & Footer)
    window.lenis = lenis;

    // Connect Lenis Scroll events to GSAP ScrollTrigger updates
    lenis.on('scroll', ScrollTrigger.update);

    // Sync Lenis rendering loops with GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable lag smoothing for instant scroll updates
    gsap.ticker.lagSmoothing(0);

    // Clean up connections on unmount
    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      window.lenis = null;
    };
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <>
      {/* 1. Percentage Preloader */}
      {loading && <Preloader onComplete={handleLoadingComplete} />}

      {/* 2. Web Layout */}
      <Navbar />
      <main style={{ width: '100%' }}>
        <Hero />
        <Story />
        <Lookbook />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
