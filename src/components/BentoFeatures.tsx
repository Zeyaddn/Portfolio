"use client";

import React from 'react';
import AnimatedSection from './AnimatedSection';
import { Shield, Rocket, Target, Heart } from 'lucide-react';

export default function BentoFeatures() {
  const cards = [
    {
      title: "Visionary Strategy",
      desc: "I don't just build; I strategize for longevity and global impact.",
      icon: <Target className="feature-icon-vibrant" color="#06b6d4" />,
      span: "row-span-2",
      bg: "radial-gradient(circle at top right, rgba(6,182,212,0.1), transparent)"
    },
    {
      title: "Scalable Architecture",
      desc: "Systems built to handle millions with zero friction.",
      icon: <Rocket className="feature-icon-vibrant" color="#8b5cf6" />,
      span: "col-span-1",
      bg: "radial-gradient(circle at bottom left, rgba(139,92,246,0.1), transparent)"
    },
    {
      title: "Pixel Perfection",
      desc: "Every detail matters. I obsess over the 1% for 100% satisfaction.",
      icon: <Heart className="feature-icon-vibrant" color="#f43f5e" />,
      span: "col-span-1",
      bg: "radial-gradient(circle at center, rgba(244,63,94,0.1), transparent)"
    },
    {
      title: "Uncompromising Quality",
      desc: "Secure, performant, and reliable engineering standards.",
      icon: <Shield className="feature-icon-vibrant" color="#10b981" />,
      span: "col-span-2",
      bg: "radial-gradient(circle at top left, rgba(16,185,129,0.1), transparent)"
    }
  ];

  return (
    <section id="philosophy" className="section philosophy-master bg-secondary">
      <div className="container">
        <div className="section-header stagger">
           <span className="section-label">PHILOSOPHY</span>
           <h2 className="section-title">Designed for <span className="text-gradient">Humanity.</span></h2>
        </div>

        <div className="bento-layout-master">
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} type="fade-up" delay={i * 150}>
              <div className={`bento-card-pro glass ${card.span}`} style={{ background: card.bg }}>
                 <div className="bento-icon-pro">{card.icon}</div>
                 <div className="bento-info-pro">
                    <h3 className="bento-title-pro">{card.title}</h3>
                    <p className="bento-desc-pro">{card.desc}</p>
                 </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bg-secondary { background: var(--bg-secondary); }
        .philosophy-master { position: relative; }

        .section-header { margin-bottom: 80px; }
        .section-label { font-size: 0.75rem; font-weight: 800; letter-spacing: 4px; color: var(--accent); display: block; margin-bottom: 15px; }
        .section-title { font-size: clamp(2.5rem, 6vw, 4rem); font-weight: 900; color: var(--text); }

        .bento-layout-master {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: repeat(2, 250px);
          gap: 25px;
        }

        .bento-card-pro {
          padding: 40px;
          border-radius: 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .bento-card-pro:hover {
          transform: translateY(-5px) scale(1.01);
          border-color: var(--accent);
        }

        .row-span-2 { grid-row: span 2; }
        .col-span-2 { grid-column: span 2; }

        .bento-icon-pro { margin-bottom: 20px; }
        .feature-icon-vibrant { width: 40px; height: 40px; }

        .bento-title-pro { font-size: 1.5rem; font-weight: 900; color: var(--text); margin-bottom: 12px; }
        .bento-desc-pro { font-size: 1rem; color: var(--text-secondary); line-height: 1.6; }

        @media (max-width: 1024px) {
          .bento-layout-master { grid-template-columns: 1fr 1fr; grid-template-rows: auto; }
          .col-span-2 { grid-column: span 1; }
          .row-span-2 { grid-row: span 1; }
          .bento-card-pro { min-height: 250px; }
        }

        @media (max-width: 768px) {
          .bento-layout-master { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
