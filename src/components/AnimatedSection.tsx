"use client";

import React, { useEffect, useRef, ReactNode, useState } from 'react';

type AnimationType = 'fade-up' | 'blur-in' | 'slide-in-right' | 'zoom-in' | 'reveal';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number | string;
  type?: AnimationType;
  style?: React.CSSProperties;
  immediate?: boolean;
}

export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  type = 'fade-up',
  style,
  immediate = false,
}: AnimatedSectionProps) {
  const domRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setIsVisible(true);
      return;
    }

    const el = domRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [immediate]);

  const transitionDelay = typeof delay === 'number' ? `${delay}ms` : delay;

  return (
    <div 
      ref={domRef} 
      className={`motion-section motion-${type} ${isVisible ? 'is-visible' : ''} ${className}`} 
      style={{ ...style, transitionDelay } as React.CSSProperties}
    >
      {type === 'reveal' ? (
        <div className="reveal-inner">
          {children}
        </div>
      ) : children}

      <style jsx global>{`
        .motion-section {
          opacity: 0;
          will-change: transform, opacity, filter;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), 
                      opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), 
                      filter 1.2s cubic-bezier(0.16, 1, 0.3, 1);
          backface-visibility: hidden;
          contain: paint;
        }

        .motion-fade-up { transform: translateY(15px); }
        .motion-blur-in { transform: scale(0.98); filter: blur(10px); }
        .motion-slide-in-right { transform: translateX(40px); }
        .motion-zoom-in { transform: scale(0.95); }
        
        .motion-reveal { 
          opacity: 1; 
          overflow: hidden; 
          transition: none; 
        }
        .motion-reveal .reveal-inner {
          transform: translateY(105%);
          transition: transform 1.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .motion-section.is-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
          filter: blur(0);
        }
        
        .motion-section.is-visible.motion-reveal .reveal-inner {
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}
