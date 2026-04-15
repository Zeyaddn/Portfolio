"use client";

import React from 'react';
import AnimatedSection from './AnimatedSection';
import { 
  Globe, Layout, Terminal, Code2, Zap, Palette, Sparkles, Layers, Cpu, Search, Activity
} from 'lucide-react';

// Custom High-Contrast Next.js SVG Component
const NextIcon = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="64" cy="64" r="64" fill="var(--text)" />
    <path d="M96 95L52.8 41.5V93H45V35h7.8l38.2 46.5V35h7.8v60z" fill="var(--bg)"/>
    <path d="M83.1 35H75.3v30.2L83.1 75V35z" fill="var(--bg)"/>
  </svg>
);

const skills = [
  { name: 'React.js', icon: <Code2 size={26} />, color: '#61DAFB', category: 'LIBRARY' },
  { name: 'Next.js', icon: <NextIcon size={26} />, color: '#ffffff', category: 'FRAMEWORK' },
  { name: 'TypeScript', icon: <Terminal size={26} />, color: '#3178C6', category: 'LOGIC' },
  { name: 'Tailwind CSS', icon: <Palette size={26} />, color: '#38BDF8', category: 'DESIGN' },
  { name: 'SEO Strategy', icon: <Globe size={26} />, color: '#10B981', category: 'MARKETING' },
  { name: 'Performance', icon: <Activity size={26} />, color: '#F59E0B', category: 'OPTIMIZATION' },
  { name: 'Bootstrap', icon: <Layout size={26} />, color: '#7952B3', category: 'UI KIT' },
  { name: 'Search Arch', icon: <Search size={26} />, color: '#6366F1', category: 'SYSTEM' },
  { name: 'Framer Motion', icon: <Sparkles size={26} />, color: '#FF0055', category: 'MOTION' },
  { name: 'Git & GitHub', icon: <Cpu size={26} />, color: '#F05032', category: 'VERSION' },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-master-final bg-secondary">
      <div className="container">
        <div className="section-header stagger">
           <span className="section-label">THE ARSENAL</span>
           <h2 className="section-title">Technological <span className="text-gradient">Core.</span></h2>
        </div>

        <div className="skills-bento-grid-final">
          {skills.map((skill, i) => (
            <AnimatedSection key={skill.name} type="fade-up" delay={i * 50}>
              <div className="skill-tile-final glass-v2">
                <div className="skill-icon-wrap-final" style={{ background: `${skill.color}15`, color: skill.color }}>
                   {skill.icon}
                </div>
                <div className="skill-info-wrap-final">
                   <div className="skill-cat-final">{skill.category}</div>
                   <span className="skill-name-final">{skill.name}</span>
                </div>
                <div className="skill-accent-final" style={{ background: skill.color }} />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bg-secondary { background: var(--bg-secondary); }
        .skills-master-final { position: relative; }
        
        .section-header { margin-bottom: 80px; }
        .section-label { font-size: 0.75rem; font-weight: 800; letter-spacing: 4px; color: var(--accent); display: block; margin-bottom: 15px; }
        .section-title { font-size: clamp(2.5rem, 6vw, 4rem); font-weight: 900; color: var(--text); }

        .skills-bento-grid-final {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .skill-tile-final {
          position: relative;
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 30px;
          border-radius: 20px;
          transition: 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
        }
        .skill-tile-final:hover {
          transform: translateY(-5px);
          background: var(--bg);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border-color: var(--accent);
        }

        .skill-icon-wrap-final {
          width: 55px; height: 55px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          z-index: 2;
          transition: 0.3s;
        }
        .skill-tile-final:hover .skill-icon-wrap-final {
          transform: scale(1.1) rotate(5deg);
        }

        .skill-info-wrap-final { z-index: 2; }
        .skill-cat-final { font-size: 0.6rem; font-weight: 950; letter-spacing: 1.5px; color: var(--text-secondary); margin-bottom: 4px; opacity: 0.4; }
        .skill-name-final { font-size: 1.2rem; font-weight: 900; color: var(--text); display: block; }

        .skill-accent-final {
          position: absolute;
          bottom: -50px; right: -50px;
          width: 120px; height: 120px;
          filter: blur(60px);
          opacity: 0;
          transition: 0.5s;
          pointer-events: none;
        }
        .skill-tile-final:hover .skill-accent-final { opacity: 0.12; }

        @media (max-width: 1024px) {
          .skills-bento-grid-final { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .skills-bento-grid-final { grid-template-columns: 1fr; }
          .skill-tile-final { padding: 25px; }
        }
      `}</style>
    </section>
  );
}
