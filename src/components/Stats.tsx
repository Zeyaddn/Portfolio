"use client";

import React, { useState, useEffect, useRef } from 'react';
import AnimatedSection from './AnimatedSection';

const stats = [
  { label: 'Years of Mastery', value: 4, suffix: '' },
  { label: 'Projects Delivered', value: 32, suffix: '' },
  { label: 'Happy Partners', value: 20, suffix: '+' },
  { label: 'Lines of Precision', value: 150, suffix: 'k+' },
];

function CountUp({ end, suffix, duration = 2000 }: { end: number, suffix: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = performance.now();
    const step = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentCount = Math.floor(progress * end);
      
      if (currentCount !== countRef.current) {
        setCount(currentCount);
        countRef.current = currentCount;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="section stats-master">
      <div className="container">
        <AnimatedSection type="fade-up">
          <div className="stats-header">
            <span className="badge">PERFORMANCE</span>
            <h2 className="stats-title">The <span className="text-gradient">Numbers</span> Behind The Craft.</h2>
          </div>
        </AnimatedSection>

        <div className="stats-grid-pro">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} type="fade-up" delay={i * 100}>
              <div className="stat-card-pro">
                <div className="stat-value-pro">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-label-pro">{stat.label}</div>
                <div className="stat-line-pro" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
      <style jsx>{`
        .stats-master { background: transparent; padding: 140px 0; border-top: 1px solid var(--glass-border); }
        
        .stats-header { text-align: center; margin-bottom: 80px; }
        .badge {
          font-size: 0.7rem; font-weight: 900; letter-spacing: 5px; color: var(--accent);
          text-transform: uppercase; border: 1px solid rgba(6,182,212,0.3);
          padding: 6px 14px; border-radius: 100px; display: inline-block; margin-bottom: 20px;
        }
        .stats-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 950; color: var(--text); letter-spacing: -1px; }

        .stats-grid-pro {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
        }
        
        .stat-card-pro { text-align: center; position: relative; padding: 20px; }
        .stat-value-pro { font-size: clamp(3rem, 6vw, 5.5rem); font-weight: 950; color: var(--text); line-height: 1; margin-bottom: 15px; }
        .stat-label-pro { font-size: 0.85rem; font-weight: 800; color: var(--accent); letter-spacing: 2px; text-transform: uppercase; }
        
        .stat-line-pro {
          width: 40px; height: 3px; background: var(--text); margin: 25px auto 0;
          opacity: 0.1; border-radius: 10px;
        }

        @media (max-width: 768px) {
          .stats-grid-pro { grid-template-columns: 1fr 1fr; }
          .stats-master { padding: 100px 0; }
        }
        @media (max-width: 480px) {
          .stats-grid-pro { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
