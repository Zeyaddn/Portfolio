"use client";

import React from 'react';
import Image from 'next/image';
import AnimatedSection from './AnimatedSection';
import { ExternalLink, Code, Sparkles } from 'lucide-react';

const projectList = [
  {
    title: "TravelSphere",
    desc: "A futuristic travel exploration platform focusing on immersive visual storytelling and seamless UI transitions.",
    tech: ["React", "CSS3", "Framer"],
    link: "https://zeyaddn.github.io/TravelSphere/",
    github: "https://github.com/zeyaddn/TravelSphere",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800&h=500",
    color: "#06b6d4"
  },
  {
    title: "Saudi Courses",
    desc: "Educational ecosystem for high-end course delivery. Features a dashboard with real-time analytics and adaptive UI.",
    tech: ["Next.js", "Bootstrap", "Vercel"],
    link: "https://courses-sity.vercel.app/",
    github: "#",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800&h=500",
    color: "#8b5cf6"
  },
  {
    title: "Productive Suite",
    desc: "A desktop-class web application for high-intensity task management and collaborative workflows.",
    tech: ["TS", "GSAP", "Three.js"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=500",
    color: "#3b82f6"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section container" style={{ overflow: 'hidden' }}>
      
      {/* Standardized Elite Header */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <AnimatedSection type="reveal">
          <div className="elite-section-badge">
             <Sparkles size={14} style={{ display: 'inline', marginRight: '6px' }} /> HANDPICKED SELECTION
          </div>
        </AnimatedSection>
        
        <AnimatedSection type="reveal" delay={200}>
          <h2 className="elite-section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </AnimatedSection>
        
        <AnimatedSection type="fade-up" delay={400}>
          <p className="elite-section-subtitle">
            A curation of high-impact digital solutions developed with 
            <span className="text-white"> clinical precision</span> and creative flair.
          </p>
        </AnimatedSection>
      </div>
      
      <div className="projects-grid-elite">
        {projectList.map((project, i) => (
          <AnimatedSection key={project.title} type="fade-up" delay={i * 100}>
            <div className="glass project-card-elite">
              <div className="card-media-elite">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  className="project-img-elite"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={i === 0}
                  style={{ objectFit: 'cover' }}
                />
                <div className="card-overlay-elite" />
                <div className="media-tag-elite">{project.tech[0]}</div>
              </div>

              <div className="card-body-elite">
                <h3 className="card-title-elite">{project.title}</h3>
                <p className="card-desc-elite">{project.desc}</p>
                
                <div className="tech-stack-elite">
                  {project.tech.map(tech => (
                    <span key={tech} className="tech-pill-elite">{tech}</span>
                  ))}
                </div>

                <div className="action-links-elite">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-elite-link-main">
                    Live Demo <ExternalLink size={16} />
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-elite-link-sec">
                    Source <Code size={16} />
                  </a>
                </div>
              </div>
              
              <div className="card-glow-elite" style={{ background: project.color } as any} />
            </div>
          </AnimatedSection>
        ))}
      </div>

      <style jsx>{`
        .elite-section-badge {
          display: inline-block;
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

        .elite-section-subtitle {
          color: var(--text-secondary);
          font-size: 1.15rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 400;
        }
        .text-white { color: #fff; font-weight: 600; }

        .projects-grid-elite {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .project-card-elite {
          border-radius: 35px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.05);
          height: 100%;
          display: flex;
          flex-direction: column;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        .card-media-elite {
          aspect-ratio: 16/10;
          position: relative;
          overflow: hidden;
        }

        .project-img-elite {
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .card-overlay-elite {
           position: absolute;
           inset: 0;
           background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.5));
           z-index: 1;
        }

        .media-tag-elite {
          position: absolute;
          top: 15px; right: 15px;
          padding: 6px 14px;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(10px);
          border-radius: 100px;
          font-size: 0.6rem;
          font-weight: 900;
          color: #fff;
          z-index: 2;
          letter-spacing: 1px;
        }

        .card-body-elite {
          padding: 30px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-title-elite {
          font-size: 1.5rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }

        .card-desc-elite {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 25px;
          opacity: 0.8;
        }

        .tech-stack-elite {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 30px;
        }

        .tech-pill-elite {
          padding: 6px 12px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          font-size: 0.7rem;
          font-weight: 700;
          color: rgba(255,255,255,0.6);
        }

        .action-links-elite {
          margin-top: auto;
          display: flex;
          gap: 12px;
        }

        .btn-elite-link-main {
          flex: 1.5;
          padding: 15px;
          background: #fff;
          color: #000;
          border-radius: 16px;
          font-weight: 800;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .btn-elite-link-sec {
          flex: 1;
          padding: 15px;
          background: rgba(255,255,255,0.02);
          color: #fff;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.1);
          font-weight: 700;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: 0.3s ease;
        }

        .btn-elite-link-main:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 30px rgba(255,255,255,0.2);
        }
        .btn-elite-link-sec:hover { background: rgba(255,255,255,0.05); }

        .card-glow-elite {
           position: absolute;
           bottom: -50px; right: -50px;
           width: 150px; height: 150px;
           filter: blur(80px);
           opacity: 0;
           transition: opacity 0.6s;
        }

        .project-card-elite:hover {
          transform: translateY(-10px);
          border-color: rgba(255,255,255,0.12);
        }
        .project-card-elite:hover .card-glow-elite { opacity: 0.15; }
        .project-card-elite:hover .project-img-elite { transform: scale(1.05); }

        @media (max-width: 1150px) { .projects-grid-elite { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) {
          .projects-grid-elite { grid-template-columns: 1fr; gap: 24px; }
          .project-card-elite { border-radius: 25px; }
        }
      `}</style>
    </section>
  );
}
