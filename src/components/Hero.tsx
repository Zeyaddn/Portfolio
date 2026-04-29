"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowDown, Globe, Mail, Code2, Zap, Rocket, 
  Layers, Cpu, Layout, Sparkles, Link, Code
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';

// Custom Next.js SVG Component
const NextIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64 64-28.7 64-64S99.3 0 64 0zm31.7 93.3L52.8 41.5V93H45V35h7.8l38.2 46.5V35h7.8v58.3z" fill="currentColor"/>
    <path d="M83.1 35H75.3v30.2L83.1 75V35z" fill="currentColor"/>
  </svg>
);

const JsonLabel = () => (
  <span style={{ fontSize: '0.8rem', fontWeight: 900, whiteSpace: 'nowrap' }}>{` { JSON } `}</span>
);

const CodeTag = () => (
  <Code size={26} />
);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (containerRef.current) {
            const { clientX, clientY } = e;
            const x = (clientX - window.innerWidth / 2) / 60;
            const y = (clientY - window.innerHeight / 2) / 60;
            
            containerRef.current.style.setProperty('--mx', `${x}px`);
            containerRef.current.style.setProperty('--my', `${y}px`);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const flyingIcons = [
    { Icon: CodeTag, size: 30, top: '15%', left: '15%', delay: '0s', opacity: 0.25 },
    { Icon: JsonLabel, size: 0, top: '8%', left: '42%', delay: '1.2s', opacity: 0.18 },
    { Icon: Cpu, size: 36, top: '18%', left: '85%', delay: '0.5s', opacity: 0.2 },
    { Icon: Globe, size: 32, top: '45%', left: '8%', delay: '2s', opacity: 0.15 },
    { Icon: Sparkles, size: 28, top: '40%', left: '92%', delay: '3.5s', opacity: 0.12 },
    { Icon: Zap, size: 34, top: '85%', left: '18%', delay: '1.8s', opacity: 0.2 },
    { Icon: Layers, size: 30, top: '82%', left: '82%', delay: '2.5s', opacity: 0.15 },
    { Icon: NextIcon, size: 32, top: '25%', left: '65%', delay: '4s', opacity: 0.1 },
  ];

  return (
    <section id="hero" className="hero-master-v3" ref={containerRef}>
      <div className="hero-background-v3">
         <div 
           className="grid-parallax-v3" 
           style={{ transform: `translate(var(--mx, 0), var(--my, 0))` }} 
         />
         <div className="glow-central-v3" />
         
         <div className="floating-icons-v3">
            {flyingIcons.map(({ Icon, size, top, left, delay, opacity }, i) => (
              <div 
                key={i} 
                className="f-icon-v3" 
                style={{ top, left, animationDelay: delay, opacity: opacity || 0.12 }}
                aria-hidden="true"
              >
                <Icon size={size} />
              </div>
            ))}
         </div>
      </div>

      <div className="container hero-stack-v3">
        <div className="hero-status-v3 animate-reveal">
           <span className="s-pulse-v3" />
           <span className="s-text-v3">AVAILABLE FOR INNOVATIVE PROJECTS</span>
        </div>

        <h1 className="hero-title-v3">
          <div className="t-row-v3">
             <AnimatedSection type="blur-in" immediate>
                <span className="t-bold-v3">ZEYAD</span>
             </AnimatedSection>
          </div>
          <div className="t-row-v3 t-art-row">
             <AnimatedSection type="blur-in" delay={300} immediate>
                <span className="t-artistic-v3">ELASSAD</span>
             </AnimatedSection>
          </div>
        </h1>

        <AnimatedSection type="fade-up" delay={600} immediate>
           <p className="hero-tag-v3">
             Senior Front-End Architect building <span className="h-span-v3">high-performance digital ecosystems</span> and technical architectures for modern brands.
           </p>
        </AnimatedSection>

        <div className="hero-action-v3 stagger">
           <a href="#projects" className="btn-v3 p-btn-v3 shadow-v3">
              VIEW CASE STUDIES <ArrowDown size={18} />
           </a>
           
           <div className="s-icon-row-v3">
              <a href="https://linkedin.com/in/zeyadelassad" target="_blank" rel="noopener noreferrer" className="s-btn-v3" aria-label="LinkedIn"><Globe size={22} /></a>
              <a href="https://github.com/zeyaddn" target="_blank" rel="noopener noreferrer" className="s-btn-v3" aria-label="Github"><Link size={22} /></a>
              <a href="mailto:zeyadkassem83@gmail.com" className="s-btn-v3" aria-label="Contact"><Mail size={22} /></a>
           </div>
        </div>
      </div>

      <style jsx>{`
        .hero-master-v3 {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          background: transparent;
          padding-top: 140px; /* Increased padding to avoid sticking to Navbar */
          text-align: center;
        }

        .hero-background-v3 { position: absolute; inset: 0; z-index: 0; }
        
        .grid-parallax-v3 {
          position: absolute; inset: -15%;
          background-image: 
            linear-gradient(rgba(var(--accent-rgb), 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(var(--accent-rgb), 0.15) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(circle at center, black 30%, transparent 80%);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }
        
        .glow-central-v3 {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 50% 45%, rgba(6,182,212,0.3) 0%, transparent 50%),
            radial-gradient(circle at 55% 55%, rgba(139,92,246,0.18) 0%, transparent 45%);
        }

        .floating-icons-v3 { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
        .f-icon-v3 {
          position: absolute;
          color: var(--accent);
          animation: floatMove 20s infinite linear;
        }
        @keyframes floatMove {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(40px, -40px) rotate(10deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }

        .container { position: relative; z-index: 10; }

        .hero-status-v3 {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 12px 28px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: 100px;
          margin-bottom: 50px;
        }
        .s-pulse-v3 { width: 8px; height: 8px; background: var(--accent); border-radius: 50%; box-shadow: 0 0 15px var(--accent); animation: pulseV3 2s infinite; }
        @keyframes pulseV3 { 0%, 100% { transform: scale(1); opacity: 0.6; } 50% { transform: scale(1.4); opacity: 1; } }
        .s-text-v3 { font-size: 0.7rem; font-weight: 850; letter-spacing: 4px; color: var(--text); }

        .hero-title-v3 {
          font-size: clamp(2.5rem, 10vw, 8.5rem); /* Subtly reduced from 12vw / 10rem */
          line-height: 0.82;
          letter-spacing: -2px;
          margin-bottom: 40px;
          text-transform: uppercase;
        }
        .t-bold-v3 { font-weight: 950; color: var(--text); }
        .t-artistic-v3 {
          font-weight: 950;
          background: linear-gradient(
            90deg, 
            var(--text) 0%, 
            var(--accent-purple) 25%, 
            var(--accent-cyan) 50%, 
            var(--accent-purple) 75%, 
            var(--text) 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textScan 4s linear infinite;
          opacity: 0.8;
          transition: 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-block;
          letter-spacing: -4px;
        }
        .t-artistic-v3:hover {
          opacity: 1;
          letter-spacing: 15px; 
          text-shadow: 0 0 60px rgba(var(--accent-rgb), 0.5);
          animation-duration: 1.5s;
        }

        @keyframes textScan {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }

        .t-art-row { margin-top: 5px; } /* Removed negative margin */

        .hero-tag-v3 {
          font-size: clamp(0.9rem, 2.5vw, 1.25rem);
          font-family: var(--font-cairo), sans-serif;
          color: var(--text-secondary);
          line-height: 1.8;
          max-width: 750px;
          margin: 0 auto 60px;
          opacity: 0.8;
        }
        .h-span-v3 { color: var(--text); font-weight: 700; opacity: 1; }

        .hero-action-v3 {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 40px;
        }

        .btn-v3 {
          padding: 22px 50px;
          font-weight: 950;
          border-radius: 100px;
          display: flex;
          align-items: center;
          gap: 15px;
          letter-spacing: 1px;
          transition: 0.4s;
        }
        .p-btn-v3 { background: var(--text); color: var(--bg); }
        .shadow-v3:hover { transform: translateY(-5px); box-shadow: 0 25px 50px rgba(0,0,0,0.15); }

        .s-icon-row-v3 { display: flex; gap: 20px; }
        .s-btn-v3 {
          width: 60px; height: 60px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: var(--text-secondary);
          transition: 0.4s;
        }
        .s-btn-v3:hover { color: var(--accent); border-color: var(--accent); transform: scale(1.1) rotate(5deg); }

        @media (max-width: 768px) {
          .hero-master-v3 { padding-top: 100px; }
          .hero-title-v3 { font-size: 4rem; letter-spacing: -1px; }
          .t-art-row { margin-top: 15px; } /* Added space for mobile */
          .hero-action-v3 { flex-direction: column; width: 100%; gap: 30px; }
          .btn-v3 { width: 100%; justify-content: center; }
          .f-icon-v3 { display: none; }
        }
      `}</style>
    </section>
  );
}
