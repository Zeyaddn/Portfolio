"use client";

import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Download, Code2, Cpu, Globe, Layers, Zap } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax Logic for background elements
  useEffect(() => {
    setIsMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const x = (window.innerWidth - e.pageX * 2) / 100;
      const y = (window.innerHeight - e.pageY * 2) / 100;
      
      const elements = containerRef.current.querySelectorAll('.parallax-el');
      elements.forEach((el, index) => {
        const speed = (index + 1) * 0.5;
        (el as HTMLElement).style.transform = `translate3d(${x * speed}px, ${y * speed}px, 0)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!isMounted) return null;

  return (
    <section id="hero" ref={containerRef} style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      padding: '180px 24px 100px',
      overflow: 'hidden',
      textAlign: 'center'
    }}>
      {/* ── Dynamic Background Elements ── */}
      <div className="hero-mesh-refined" />
      <div className="hero-radial-vibe" />
      
      {/* Floating Particles/Languages */}
      <div className="floating-layer">
         <div className="parallax-el floating-item pos-1 animate-float" style={{ animationDelay: '0s', color: 'var(--accent-cyan)' }}><Code2 size={45} strokeWidth={1} /></div>
         <div className="parallax-el floating-item pos-2 animate-float" style={{ animationDelay: '-2s', color: 'var(--accent-purple)' }}><Zap size={35} strokeWidth={1} /></div>
         <div className="parallax-el floating-item pos-3 animate-float" style={{ animationDelay: '-4s', color: 'var(--accent-blue)' }}><Cpu size={50} strokeWidth={1} /></div>
         <div className="parallax-el floating-item pos-4 animate-float" style={{ animationDelay: '-6s', color: 'rgba(255,255,255,0.2)' }}><Layers size={40} strokeWidth={1} /></div>
         <div className="parallax-el floating-item pos-5 animate-float" style={{ animationDelay: '-1s', color: 'var(--accent-cyan)' }}><Globe size={48} strokeWidth={1} /></div>
         <div className="parallax-el floating-label pos-6 animate-float" style={{ animationDelay: '-3s' }}>{`{ JSON }`}</div>
         <div className="parallax-el floating-label pos-7 animate-float" style={{ animationDelay: '-5s' }}>NODE_JS</div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Elite Minimalist Status & Organizing elements together */}
        <div style={{ marginBottom: '32px' }}>
          <AnimatedSection type="blur-in" immediate>
            <div className="elite-status-pill">
              <span className="live-indicator" />
              <span>AVAILABLE FOR WORK</span>
            </div>
          </AnimatedSection>
        </div>

        {/* The Name: Reveal Effect */}
        <div style={{ marginBottom: '24px' }}>
          <AnimatedSection type="reveal" immediate>
            <h1 className="elite-title-hero">
              ZEYAD <span className="text-gradient">ELASSAD</span>
            </h1>
          </AnimatedSection>
        </div>

        {/* Subtitle */}
        <AnimatedSection type="fade-up" delay={300} immediate>
          <p className="elite-subtitle-hero">
            Senior Front-End Architect building
            <span className="text-highlight"> high-performance digital ecosystems</span>
            <br className="desktop-only" /> 
            and technical architectures for modern brands.
          </p>
        </AnimatedSection>

        {/* Integrated Buttons */}
        <AnimatedSection type="fade-up" delay={500} immediate>
          <div className="hero-actions-elite">
            <a href="#projects" className="btn-luxe-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="/cv.pdf" className="btn-luxe-ghost">
              Download CV <Download size={16} />
            </a>
          </div>
        </AnimatedSection>

      </div>

      <style jsx>{`
        .elite-title-hero {
          font-size: clamp(3.2rem, 11vw, 8rem);
          font-weight: 800;
          line-height: 0.9;
          letter-spacing: -0.05em;
          color: #fff;
          font-family: var(--font-sans) !important;
          margin: 0;
        }

        .elite-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 18px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 100px;
          color: var(--accent-cyan);
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.25em;
          text-transform: uppercase;
        }
        .live-indicator { 
          width: 7px; height: 7px; border-radius: 50%; background: var(--accent-cyan); 
          box-shadow: 0 0 10px var(--accent-cyan);
          animation: status-pulse 2s infinite;
        }
        @keyframes status-pulse { 0%, 100% { transform: scale(1); opacity: 0.6; } 50% { transform: scale(1.3); opacity: 1; } }

        .elite-subtitle-hero {
          font-size: clamp(1.15rem, 2.2vw, 1.45rem);
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 750px;
          margin: 0 auto 50px;
          font-weight: 400;
        }
        .text-highlight { color: #fff; font-weight: 600; margin: 0 6px; }

        .hero-actions-elite {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-luxe-primary {
          padding: 20px 50px;
          background: #fff;
          color: #000;
          border-radius: 100px;
          font-weight: 800;
          font-size: 1.05rem;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .btn-luxe-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px rgba(255,255,255,0.25);
        }

        .btn-luxe-ghost {
          padding: 20px 45px;
          background: rgba(255,255,255,0.015);
          border: 1px solid rgba(255,255,255,0.08);
          color: #fff;
          border-radius: 100px;
          font-weight: 600;
          font-size: 1.05rem;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          backdrop-filter: blur(10px);
        }
        .btn-luxe-ghost:hover {
          background: rgba(255,255,255,0.04);
          transform: translateY(-4px);
        }

        /* ── Dynamic Background Styles ── */
        .hero-mesh-refined {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255,255,255,0.05) 1.5px, transparent 1.5px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1.5px, transparent 1.5px);
          background-size: 80px 80px;
          mask-image: radial-gradient(circle at center, black, transparent 80%);
          z-index: 0;
        }

        .hero-radial-vibe {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.08) 0%, transparent 65%);
          z-index: 1;
        }

        .floating-layer { position: absolute; inset: 0; pointer-events: none; z-index: 2; overflow: hidden; }
        .floating-item { 
          position: absolute; 
          color: rgba(255,255,255,0.12); /* Increased opacity */
          filter: drop-shadow(0 0 10px rgba(255,255,255,0.05));
          transition: color 0.3s;
        }
        .floating-item:hover { color: var(--accent-cyan); }
        
        .floating-label { 
          position: absolute; 
          color: rgba(255,255,255,0.08); /* Increased opacity */
          font-size: 0.75rem; 
          font-weight: 800; 
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .pos-1 { top: 15%; left: 10%; }
        .pos-2 { top: 75%; left: 15%; }
        .pos-3 { top: 20%; right: 10%; }
        .pos-4 { top: 65%; right: 15%; }
        .pos-5 { top: 45%; left: 5%; opacity: 0.5; }
        .pos-6 { top: 10%; left: 35%; }
        .pos-7 { bottom: 15%; right: 35%; }

        @media (max-width: 768px) {
          .desktop-only { display: none; }
          .hero-title-refined { font-size: 3.8rem; letter-spacing: -0.04em; }
          
          /* Show floating items on mobile with optimized scale */
          .floating-item { transform: scale(0.7); }
          .floating-label { font-size: 0.6rem; opacity: 0.15; }
          .pos-1 { top: 10%; left: 5%; }
          .pos-2 { bottom: 10%; left: 10%; }
          .pos-3 { top: 15%; right: 5%; }
          .pos-4 { bottom: 15%; right: 10%; }
          .pos-5 { display: none; } /* Hide some to avoid clutter */
          
          .btn-luxe-primary, .btn-luxe-ghost { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
