"use client";

import React from 'react';
import AnimatedSection from './AnimatedSection';
import { Code2, Layout, Zap, Cpu, Orbit } from 'lucide-react';

export default function BentoFeatures() {
  const features = [
    { icon: <Code2 size={24} strokeWidth={1.5} />, color: '#06b6d4', title: 'Clean Architecture', desc: 'Engineering robust, type-safe foundations for scalable web solutions.', label: 'LOGIC' },
    { icon: <Layout size={24} strokeWidth={1.5} />, color: '#8b5cf6', title: 'Immersive UI', desc: 'Designing interfaces that combine aesthetic beauty with intuitive flow.', label: 'INTERFACE' },
    { icon: <Zap size={24} strokeWidth={1.5} />, color: '#3b82f6', title: 'Fluid Motion', desc: 'Integrating high-performance animations to breathe life into designs.', label: 'UX' },
    { icon: <Cpu size={24} strokeWidth={1.5} />, color: '#ffbd2e', title: 'Performance First', desc: 'Focusing on Core Web Vitals and carbon-light digital delivery.', label: 'CORE' },
  ];

  return (
    <section id="features" className="section container">
      
      {/* Standardized Elite Header */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <AnimatedSection type="reveal">
          <div className="elite-section-badge">
             <Orbit size={14} className="spin-slow" style={{ marginRight: '8px' }} /> NEXT GEN PHILOSOPHY
          </div>
        </AnimatedSection>
        
        <AnimatedSection type="reveal" delay={200}>
          <h2 className="elite-section-title">
            Merging <span className="text-gradient">Logic</span> with Intuition
          </h2>
        </AnimatedSection>
      </div>

      <div className="elite-bento-layout">
        {/* Featured Prime Card */}
        <div className="elite-bento-prime">
          <AnimatedSection type="fade-up" delay={400}>
            <div className="glass elite-prime-card">
              <div className="prime-content">
                <h3 className="prime-headline">Architecting the future of digital interactions.</h3>
                <p className="prime-text">
                  My philosophy is simple: software should be as delightful to use as it is powerful. I bridge the gap between abstract concepts and lived digital experiences.
                </p>
                <div className="prime-stats">
                   <div className="stat-pro">
                      <span className="stat-num">30+</span>
                      <span className="stat-txt">Partnerships</span>
                   </div>
                   <div className="stat-pro">
                      <span className="stat-num">99%</span>
                      <span className="stat-txt">Uptime</span>
                   </div>
                </div>
              </div>
              <div className="prime-visual-mesh" />
            </div>
          </AnimatedSection>
        </div>

        {/* Feature Grid */}
        <div className="elite-bento-grid">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} type="fade-up" delay={i * 80 + 500}>
              <div className="glass elite-feature-card">
                <div className="feat-header">
                   <div className="feat-icon" style={{ '--color': feature.color } as any}>
                      {feature.icon}
                   </div>
                   <span className="feat-label">{feature.label}</span>
                </div>
                <h4 className="feat-title">{feature.title}</h4>
                <p className="feat-desc">{feature.desc}</p>
                <div className="feat-glow" style={{ background: feature.color } as any} />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <style jsx>{`
        .elite-section-badge {
          display: inline-flex;
          align-items: center;
          padding: 8px 18px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 100px;
          color: var(--accent-cyan);
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 3px;
          margin-bottom: 24px;
          text-transform: uppercase;
        }

        .elite-section-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 800;
          letter-spacing: -2px;
          color: #fff;
          margin-bottom: 20px;
          line-height: 1;
        }

        .elite-bento-layout {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .elite-prime-card {
          padding: 60px;
          border-radius: 40px;
          background: rgba(255,255,255,0.012);
          border: 1px solid rgba(255,255,255,0.05);
          position: relative;
          overflow: hidden;
        }

        .prime-headline {
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 800;
          color: #fff;
          margin-bottom: 24px;
          max-width: 600px;
          letter-spacing: -1.5px;
          line-height: 1.1;
        }

        .prime-text {
          font-size: 1.15rem;
          color: var(--text-secondary);
          max-width: 650px;
          line-height: 1.6;
          margin-bottom: 45px;
        }

        .prime-stats { display: flex; gap: 50px; }
        .stat-num { font-size: 2.2rem; font-weight: 800; color: #fff; display: block; line-height: 1; }
        .stat-txt { font-size: 0.7rem; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px; }

        .elite-bento-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .elite-feature-card {
          padding: 35px;
          border-radius: 35px;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          gap: 20px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .feat-header { display: flex; justify-content: space-between; align-items: flex-start; }
        .feat-icon {
          width: 50px; height: 50px; border-radius: 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex; align-items: center; justify-content: center;
          color: var(--color);
          transition: transform 0.4s;
        }
        .feat-label { font-size: 0.6rem; font-weight: 900; color: rgba(255,255,255,0.3); letter-spacing: 2px; }
        .feat-title { font-size: 1.25rem; font-weight: 800; color: #fff; margin: 0; }
        .feat-desc { font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5; opacity: 0.8; margin: 0; }

        .feat-glow {
          position: absolute; bottom: -50px; right: -50px;
          width: 120px; height: 120px; filter: blur(70px);
          opacity: 0.03; transition: opacity 0.4s;
        }

        .elite-feature-card:hover { 
          transform: translateY(-8px); border-color: rgba(255,255,255,0.12); background: rgba(255,255,255,0.03);
        }
        .elite-feature-card:hover .feat-icon { transform: scale(1.1) rotate(5deg); }
        .elite-feature-card:hover .feat-glow { opacity: 0.15; }

        .spin-slow { animation: spin 10s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        @media (max-width: 1024px) { .elite-bento-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) {
          .elite-bento-grid { grid-template-columns: 1fr; }
          .elite-prime-card { padding: 40px 30px; }
          .prime-stats { flex-direction: column; gap: 20px; }
        }
      `}</style>
    </section>
  );
}
