"use client";

import React from 'react';
import AnimatedSection from './AnimatedSection';

const stats = [
  { label: 'Indusry Exp', value: '4+', prefix: 'Year' },
  { label: 'Completed', value: '30+', prefix: 'Proj' },
  { label: 'Global', value: '15+', prefix: 'Cli' },
  { label: 'Solutions', value: '100%', prefix: 'Success' },
];

export default function Stats() {
  return (
    <section className="container" style={{ paddingBottom: '120px' }}>
      <div className="stats-grid-pro">
        {stats.map((stat, i) => (
          <AnimatedSection key={stat.label} type="blur-in" delay={i * 100}>
            <div className="stat-card-pro">
              <div className="stat-prefix-pro">{stat.prefix}</div>
              <div className="stat-value-pro text-gradient">{stat.value}</div>
              <div className="stat-label-pro">{stat.label}</div>
            </div>
          </AnimatedSection>
        ))}
      </div>
      <style jsx>{`
        .stats-grid-pro {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          background: rgba(255,255,255,0.01);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 40px;
          padding: 60px 20px;
          backdrop-filter: blur(20px);
        }
        
        .stat-card-pro {
          text-align: center;
          position: relative;
        }
        
        .stat-card-pro::after {
          content: '';
          position: absolute;
          right: -10px;
          top: 20%;
          height: 60%;
          width: 1px;
          background: rgba(255,255,255,0.08);
        }
        .stat-card-pro:last-child::after { display: none; }

        .stat-prefix-pro {
           font-size: 0.7rem;
           font-weight: 800;
           color: var(--accent-cyan);
           text-transform: uppercase;
           letter-spacing: 3px;
           margin-bottom: 5px;
           opacity: 0.6;
        }

        .stat-value-pro {
          font-size: clamp(3rem, 5vw, 4.5rem);
          font-weight: 950;
          letter-spacing: -4px;
          margin-bottom: 5px;
          line-height: 1;
        }

        .stat-label-pro {
          font-size: 0.85rem;
          font-weight: 800;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 2px;
          opacity: 0.5;
        }

        @media (max-width: 900px) {
          .stats-grid-pro { grid-template-columns: repeat(2, 1fr); gap: 40px; padding: 40px 20px; }
          .stat-card-pro::after { display: none; }
          .stat-value-pro { font-size: 3rem; }
        }
        @media (max-width: 480px) {
          .stats-grid-pro { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
