"use client";

import React from 'react';
import AnimatedSection from './AnimatedSection';

const stats = [
  { label: 'Years of Mastery', value: '04' },
  { label: 'Projects Delivered', value: '32' },
  { label: 'Happy Partners', value: '20' },
  { label: 'Lines of Precision', value: '150k+' },
];

export default function Stats() {
  return (
    <section className="section stats-master">
      <div className="container">
        <div className="stats-grid-pro">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} type="fade-up" delay={i * 100}>
              <div className="stat-card-pro">
                <div className="stat-value-pro">{stat.value}</div>
                <div className="stat-label-pro">{stat.label}</div>
                <div className="stat-line-pro" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
      <style jsx>{`
        .stats-master { background: var(--bg); padding: 100px 0; border-top: 1px solid var(--glass-border); }
        .stats-grid-pro {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
        }
        
        .stat-card-pro { text-align: center; position: relative; padding: 20px; }
        .stat-value-pro { font-size: clamp(3rem, 6vw, 5rem); font-weight: 950; color: var(--text); line-height: 1; margin-bottom: 15px; }
        .stat-label-pro { font-size: 0.85rem; font-weight: 800; color: var(--accent); letter-spacing: 2px; text-transform: uppercase; }
        
        .stat-line-pro {
          width: 40px; height: 3px; background: var(--text); margin: 25px auto 0;
          opacity: 0.1; border-radius: 10px;
        }

        @media (max-width: 768px) {
          .stats-grid-pro { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 480px) {
          .stats-grid-pro { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
