"use client";

import React from 'react';
import AnimatedSection from './AnimatedSection';
import { Box, Code2, Cpu, Globe, Layout, Layers, Terminal, Zap, Sparkles, Palette } from 'lucide-react';

const skills = [
  { name: 'HTML5', icon: <Globe size={26} strokeWidth={1.5} />, color: '#E34F26' },
  { name: 'CSS3', icon: <Layout size={26} strokeWidth={1.5} />, color: '#1572B6' },
  { name: 'JavaScript', icon: <Terminal size={26} strokeWidth={1.5} />, color: '#F7DF1E' },
  { name: 'TypeScript', icon: <Terminal size={26} strokeWidth={1.5} />, color: '#3178C6' },
  { name: 'React.js', icon: <Code2 size={26} strokeWidth={1.5} />, color: '#61DAFB' },
  { name: 'Next.js', icon: <Zap size={26} strokeWidth={1.5} />, color: '#ffffff' },
  { name: 'Tailwind CSS', icon: <Palette size={26} strokeWidth={1.5} />, color: '#38B2AC' },
  { name: 'Framer Motion', icon: <Sparkles size={26} strokeWidth={1.5} />, color: '#ffbd2e' },
  { name: 'Bootstrap', icon: <Box size={26} strokeWidth={1.5} />, color: '#7952B3' },
  { name: 'SASS/SCSS', icon: <Layers size={26} strokeWidth={1.5} />, color: '#CC6699' },
  { name: 'Git & GitHub', icon: <Cpu size={26} strokeWidth={1.5} />, color: '#F05032' },
];

export default function Skills() {
  return (
    <section id="skills" className="section container">
      
      {/* Organized Header: Matching Hero Aesthetic */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <AnimatedSection type="reveal">
          <div className="elite-section-badge">TECHNICAL ARSENAL</div>
        </AnimatedSection>
        
        <AnimatedSection type="reveal" delay={200}>
          <h2 className="elite-section-title">
            Modern <span className="text-gradient">Capabilities</span>
          </h2>
        </AnimatedSection>
        
        <AnimatedSection type="fade-up" delay={400}>
          <p className="elite-section-subtitle">
            Leveraging a high-tier stack to build scalable, 
            <span className="text-white"> performance-driven</span> digital solutions.
          </p>
        </AnimatedSection>
      </div>

      <div className="skills-grid-boutique">
        {skills.map((skill, i) => (
          <AnimatedSection 
            key={skill.name} 
            type="fade-up" 
            delay={i * 60}
          >
            <div className="glass skill-card-elite" style={{ '--accent': skill.color } as any}>
              <div className="skill-icon-wrap-elite">
                {skill.icon}
                <div className="skill-glow-elite" />
              </div>
              <h3 className="skill-name-elite">{skill.name}</h3>
            </div>
          </AnimatedSection>
        ))}
      </div>

      <style jsx>{`
        .elite-section-badge {
          display: inline-block;
          padding: 8px 20px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 100px;
          color: var(--accent-cyan);
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 4px;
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

        .elite-section-subtitle {
          color: var(--text-secondary);
          font-size: 1.15rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 400;
        }
        .text-white { color: #fff; font-weight: 600; }

        .skills-grid-boutique {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 24px;
        }

        .skill-card-elite {
          padding: 40px 24px;
          border-radius: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          background: rgba(255,255,255,0.015);
          border: 1px solid rgba(255,255,255,0.05);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
        }

        .skill-icon-wrap-elite {
          position: relative;
          color: var(--accent);
          transition: transform 0.4s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skill-glow-elite {
          position: absolute;
          inset: -15px;
          background: var(--accent);
          filter: blur(25px);
          opacity: 0.05;
          transition: opacity 0.4s;
        }

        .skill-name-elite {
          font-size: 1.15rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.5px;
          margin: 0;
        }

        .skill-card-elite:hover {
          transform: translateY(-8px);
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.15);
        }
        .skill-card-elite:hover .skill-icon-wrap-elite { transform: scale(1.1) rotate(5deg); }
        .skill-card-elite:hover .skill-glow-elite { opacity: 0.2; }

        @media (max-width: 640px) {
          .skills-grid-boutique { grid-template-columns: 1fr 1fr; gap: 16px; }
          .skill-card-elite { padding: 30px 20px; }
        }
      `}</style>
    </section>
  );
}
