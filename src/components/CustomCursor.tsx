"use client";

import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      
      mousePos.current = { x: e.clientX, y: e.clientY };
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

    let animationId: number;
    const animate = () => {
      const ringLerp = isHovered ? 0.2 : 0.12;

      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ringLerp;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ringLerp;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) scale(${isHovered ? 1.4 : 1})`;
      }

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
      <div
        ref={ringRef}
        className="cursor-ring-v6"
        style={{ opacity: isVisible ? 0.3 : 0 }}
      >
        <div className={`ring-inner ${isHovered ? 'hovered' : ''}`} />
      </div>

      <style jsx global>{`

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
