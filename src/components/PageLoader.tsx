"use client";

import React, { useState, useEffect } from 'react';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Immediate content fade-in
    setTimeout(() => setShowContent(true), 50);

    // Optimized progress for Lighthouse
    const startTime = Date.now();
    const duration = 500;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progressVal = Math.min((elapsed / duration) * 100, 100);
      
      setProgress(progressVal);

      if (progressVal < 100) {
        requestAnimationFrame(animate);
      } else {
        // Reduced delay for faster FCP/LCP
        setTimeout(() => setLoading(false), 250);
      }
    };

    requestAnimationFrame(animate);
  }, []);

  if (!loading) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#050505',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: progress === 100 ? 0 : 1,
      transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 0.6s ease',
      pointerEvents: 'none'
    }}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        opacity: showContent ? 1 : 0,
        transform: showContent ? 'translateY(0)' : 'translateY(20px)',
        filter: showContent ? 'blur(0)' : 'blur(10px)',
        transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        padding: '0 40px'
      }}>
        {/* Animated Brand Name */}
        <div style={{
          display: 'flex',
          gap: '12px',
          overflow: 'hidden',
          marginBottom: '20px'
        }}>
          <span style={{
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
            fontWeight: '950',
            letterSpacing: '-4px',
            color: '#fff',
            display: 'inline-block',
            animation: 'revealText 1s cubic-bezier(0.77, 0, 0.175, 1) forwards'
          }}>ZEYAD</span>
          <span className="text-gradient" style={{
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
            fontWeight: '950',
            letterSpacing: '-4px',
            display: 'inline-block',
            animation: 'revealText 1s cubic-bezier(0.77, 0, 0.175, 1) 0.1s forwards',
            transform: 'translateY(110%)'
          }}>ELASSAD</span>
        </div>

        {/* Minimal Progress Line with Glow */}
        <div style={{
          width: '180px',
          height: '2px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: '100px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))',
            boxShadow: '0 0 15px var(--accent-cyan)',
            transition: 'width 0.1s linear'
          }} />
        </div>
      </div>

      <style jsx>{`
        @keyframes revealText {
          from { transform: translateY(110%); filter: blur(5px); }
          to { transform: translateY(0); filter: blur(0); }
        }
      `}</style>
    </div>
  );
}
