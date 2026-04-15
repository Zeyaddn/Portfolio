"use client";

import React from 'react';
import Image from 'next/image';
import AnimatedSection from './AnimatedSection';
import { 
  ExternalLink, Link as LinkIcon, Plus, CheckCircle2, 
  Code2, Zap, Terminal, Palette, Globe, Cpu 
} from 'lucide-react';

const projectList = [
  {
    title: "Saudi Educational LXP",
    category: "LMS / ED-TECH",
    desc: "A high-performance interactive LMS for a leading Saudi university. Features SCORM 2004 compliance, dual dashboards, and RTL design for 200+ concurrent users.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1200",
    link: "https://courses-sity.vercel.app/",
    github: "#",
    color: "#10b981",
    tech: [
      { name: "Next.js", icon: <Zap size={14} /> },
      { name: "TS", icon: <Terminal size={14} /> },
      { name: "RTL", icon: <Globe size={14} /> }
    ]
  },
  {
    title: "FinTech Pro Dashboard",
    category: "FINANCIAL SYSTEMS",
    desc: "Professional financial portal with real-time balance tracking, global transfers, and virtual card management. Optimized for 100% reliability and smooth UX.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    link: "https://fin-tech-money.vercel.app/",
    github: "#",
    color: "#3b82f6",
    tech: [
      { name: "React", icon: <Code2 size={14} /> },
      { name: "Framer", icon: <Cpu size={14} /> },
      { name: "Tailwind", icon: <Palette size={14} /> }
    ]
  },
  {
    title: "Travel Sphere",
    category: "CREATIVE EXPERIENCE",
    desc: "A cinematic immersion into global travel discovery. Built with React core principles for ultra-smooth state management and visual fidelity.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200",
    link: "https://zeyaddn.github.io/TravelSphere/",
    github: "https://github.com/zeyaddn/TravelSphere",
    color: "#06b6d4",
    tech: [
      { name: "React", icon: <Code2 size={14} /> },
      { name: "GSAP", icon: <Cpu size={14} /> },
      { name: "CSS3", icon: <Palette size={14} /> }
    ]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section projects-compact bg-secondary">
      <div className="container">
        <div className="section-header-compact">
           <span className="label-mini">SELECTED WORKS</span>
           <h2 className="title-compact">Technical <span className="text-gradient">Portfolio.</span></h2>
        </div>

        <div className="compact-stack">
          {projectList.map((project, i) => (
            <AnimatedSection key={project.title} type="fade-up" delay={i * 100}>
              <div className="c-card glass">
                 {/* Compact Image */}
                 <div className="c-visual">
                     <Image 
                       src={project.image} 
                       alt={`Project Thumbnail: ${project.title}`} 
                       fill 
                       priority={i === 0}
                       className="c-img"
                       sizes="(max-width: 768px) 100vw, 320px"
                     />
                    <div className="c-overlay" />
                 </div>

                 {/* Compact Content */}
                 <div className="c-info">
                    <div className="c-top">
                       <span className="c-tag" style={{ color: project.color }}>{project.category}</span>
                       <h3 className="c-title">{project.title}</h3>
                       <p className="c-desc">{project.desc}</p>
                    </div>

                    <div className="c-bottom">
                       <div className="tech-strip">
                          {project.tech.map(t => (
                            <div key={t.name} className="tech-pill">
                               {t.icon}
                               <span>{t.name}</span>
                            </div>
                          ))}
                       </div>
                       
                       <div className="c-actions">
                          <a href={project.link} className="c-btn primary-compact" target="_blank" rel="noopener noreferrer" aria-label={`View Live Demo of ${project.title}`}>
                             DEMO <ExternalLink size={14} />
                          </a>
                          <a href={project.github} className="c-btn secondary-compact" aria-label={`View ${project.title} on GitHub`}>
                             <LinkIcon size={14} />
                          </a>
                       </div>
                    </div>
                 </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="cta-footer-compact stagger">
           <button className="btn-simple glass" aria-label="Request a custom project solution">
              <Plus size={18} />
              <span>REQUEST CUSTOM SOLUTION</span>
           </button>
        </div>
      </div>

      <style jsx>{`
        .bg-secondary { background: var(--bg-secondary); }
        .projects-compact { position: relative; padding: 100px 0; }
        
        .section-header-compact { margin-bottom: 60px; }
        .label-mini { font-size: 0.65rem; font-weight: 900; letter-spacing: 4px; color: var(--accent); display: block; margin-bottom: 10px; }
        .title-compact { font-size: clamp(2.5rem, 5vw, 3.5rem); font-weight: 950; color: var(--text); }

        .compact-stack { display: flex; flex-direction: column; gap: 20px; }

        .c-card {
          display: grid;
          grid-template-columns: 320px 1fr;
          height: 340px;
          border-radius: 24px;
          overflow: hidden;
          transition: 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid var(--glass-border);
        }
        .c-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border-color: var(--accent);
        }

        .c-visual { position: relative; overflow: hidden; background: #000; aspect-ratio: 16 / 9; }
        .c-img { object-fit: cover; opacity: 0.8; transition: 1s; }
        .c-card:hover .c-img { opacity: 1; transform: scale(1.04); }
        .c-overlay { position: absolute; inset: 0; background: linear-gradient(to right, transparent, rgba(0,0,0,0.2)); }

        .c-info {
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: var(--card-bg);
          border-left: 1px solid var(--glass-border);
        }

        .c-tag { font-size: 0.6rem; font-weight: 850; letter-spacing: 2px; margin-bottom: 12px; display: block; }
        .c-title { font-size: 1.8rem; font-weight: 950; color: var(--text); line-height: 1.1; margin-bottom: 15px; }
        .c-desc { font-size: 0.95rem; color: var(--text-secondary); line-height: 1.5; max-width: 500px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

        .tech-strip { display: flex; gap: 12px; }
        .tech-pill {
          display: flex; align-items: center; gap: 6px;
          padding: 6px 12px; border-radius: 100px;
          background: var(--bg); border: 1px solid var(--glass-border);
          font-size: 0.7rem; font-weight: 800; color: var(--text-secondary);
        }

        .c-actions { 
          display: flex; 
          align-items: center; 
          gap: 16px; /* Increased from 12px for better breathing room */
          margin-top: 15px; /* Increased from 5px to prevent "sticking" to tech pills */
        }
        .c-btn {
          padding: 10px 22px; border-radius: 12px;
          font-size: 0.75rem; font-weight: 900;
          display: flex; align-items: center; gap: 8px;
          transition: 0.3s;
          letter-spacing: 1px;
        }
        .primary-compact { background: var(--text); color: var(--bg); }
        .secondary-compact { border: 1px solid var(--glass-border); color: var(--text); padding: 12px; }
        .primary-compact:hover { transform: translateX(5px); }
        .secondary-compact:hover { border-color: var(--accent); color: var(--accent); }

        .cta-footer-compact { display: flex; justify-content: center; margin-top: 50px; }
        .btn-simple {
          padding: 16px 36px; border-radius: 100px;
          display: flex; align-items: center; gap: 12px;
          font-weight: 900; letter-spacing: 2px; color: var(--text);
          font-size: 0.85rem; transition: 0.3s;
        }
        .btn-simple:hover { background: var(--text); color: var(--bg); }

        @media (max-width: 900px) {
          .c-card { grid-template-columns: 1fr; height: auto; }
          .c-visual { height: 220px; }
          .c-info { padding: 30px; border-left: none; border-top: 1px solid var(--glass-border); }
          .c-title { font-size: 1.5rem; }
          .c-desc { -webkit-line-clamp: 3; }
          .tech-strip { margin-top: 20px; } /* Added space for mobile */
        }
      `}</style>
    </section>
  );
}
