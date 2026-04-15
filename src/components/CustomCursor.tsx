"use client";

import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const leftBracketRef = useRef<HTMLSpanElement>(null);
  const rightBracketRef = useRef<HTMLSpanElement>(null);

  // Position & Velocity Refs
  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const velocity = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check for mobile
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      
      // Calculate velocity for dynamic bracket spreading
      const deltaX = e.clientX - lastMousePos.current.x;
      const deltaY = e.clientY - lastMousePos.current.y;
      velocity.current = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      mousePos.current = { x: e.clientX, y: e.clientY };
      lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('resize', checkMobile);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    // High-performance animation cycle
    let animationId: number;
    const animate = () => {
      // 1. Smoothly follow the mouse (Lerp)
      const dotLerp = 0.35;
      const ringLerp = isHovered ? 0.2 : 0.12;

      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * dotLerp;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * dotLerp;

      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ringLerp;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ringLerp;

      // 2. Bracket Spreading Logic (Creative Programming Theme)
      // Brackets move apart as velocity increases
      const baseSpread = isHovered ? 12 : 6;
      const spreadAmount = baseSpread + Math.min(velocity.current / 15, 20);
      
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0)`;
      }
      
      if (leftBracketRef.current) {
        leftBracketRef.current.style.transform = `translateX(-${spreadAmount}px) rotate(-${velocity.current / 10}deg)`;
      }
      
      if (rightBracketRef.current) {
        rightBracketRef.current.style.transform = `translateX(${spreadAmount}px) rotate(${velocity.current / 10}deg)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) scale(${isHovered ? 1.4 : 1})`;
      }

      // Decay velocity for smooth closing
      velocity.current *= 0.92;

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('resize', checkMobile);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationId);
    };
  }, [isVisible, isHovered]);

  if (isMobile) return null;

  return (
    <>
      {/* 🚀 Programming Brackets Cursor */}
      <div
        ref={dotRef}
        className="cursor-dev-v6"
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        <span ref={leftBracketRef} className="cursor-bracket">{'{'}</span>
        <div className="center-dot" />
        <span ref={rightBracketRef} className="cursor-bracket">{'}'}</span>
      </div>

      {/* 🌀 Dashed Background Ring */}
      <div
        ref={ringRef}
        className="cursor-ring-v6"
        style={{ opacity: isVisible ? 0.3 : 0 }}
      >
        <div className={`ring-inner ${isHovered ? 'hovered' : ''}`} />
      </div>

      <style jsx global>{`
        .cursor-dev-v6 {
          position: fixed;
          top: 0; left: 0;
          width: 0; height: 0;
          display: flex; align-items: center; justify-content: center;
          pointer-events: none;
          z-index: 10000;
          mix-blend-mode: difference;
          will-change: transform;
        }

        .center-dot {
          width: 3px; height: 3px;
          background: var(--accent);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--accent);
        }

        .cursor-bracket {
          position: absolute;
          font-family: var(--font-cairo), monospace;
          font-size: 1.1rem;
          font-weight: 900;
          color: var(--accent);
          transition: opacity 0.3s ease;
          will-change: transform;
        }

        .cursor-ring-v6 {
          position: fixed;
          top: 0; left: 0;
          width: 48px; height: 48px;
          margin-top: -24px; margin-left: -24px;
          pointer-events: none;
          z-index: 9999;
          will-change: transform;
          display: flex; align-items: center; justify-content: center;
        }

        .ring-inner {
          width: 100%; height: 100%;
          border: 1px dashed var(--accent);
          border-radius: 50%;
          animation: slowRotate 15s linear infinite;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ring-inner.hovered {
          border-style: solid;
          transform: scale(1.1);
          opacity: 0.6;
        }

        @keyframes slowRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
