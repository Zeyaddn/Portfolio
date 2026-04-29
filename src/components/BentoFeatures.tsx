"use client";

import React, { useRef, useEffect } from 'react';
import AnimatedSection from './AnimatedSection';
import { Shield, Rocket, Target, Heart } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Torus, Float } from '@react-three/drei';
import * as THREE from 'three';

function PhilosophyScene() {
  const groupRef = useRef<THREE.Group>(null);
  const pageRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current || !pageRef.current) return;
    const t = clock.getElapsedTime();
    
    // Smooth tilt for the page
    pageRef.current.rotation.y = THREE.MathUtils.lerp(pageRef.current.rotation.y, pointer.x * 0.45, 0.05);
    pageRef.current.rotation.x = THREE.MathUtils.lerp(pageRef.current.rotation.x, -pointer.y * 0.3, 0.05);
    
    // Page Assembly Animation
    pageRef.current.children.forEach((child, i) => {
      const delay = i * 0.15;
      const progress = Math.max(0, Math.min(1, (t - delay) * 0.8));
      
      if (i === 0) child.scale.setScalar(THREE.MathUtils.lerp(0.8, 1, progress));
      else if (i === 1) child.position.y = THREE.MathUtils.lerp(1.5, 0.85, progress);
      else child.position.z = THREE.MathUtils.lerp(3, 0, progress);
      
      if (child instanceof THREE.Mesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach(mat => {
            if ('opacity' in mat) mat.opacity = THREE.MathUtils.lerp(0, 1, progress);
          });
        } else if ('opacity' in child.material) {
          child.material.opacity = THREE.MathUtils.lerp(0, 1, progress);
        }
      }
    });

    groupRef.current.children.forEach((child, i) => {
      if (child !== pageRef.current) {
        child.position.y += Math.sin(t * 1.5 + i) * 0.006;
        child.rotation.y += 0.01;
      }
    });
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={1.2} />
      <pointLight position={[10, 10, 10]} intensity={4} color="#06b6d4" />
      <pointLight position={[-10, -10, 10]} intensity={4} color="#8b5cf6" />

      {/* The Building Website */}
      <group ref={pageRef}>
        {/* Main Canvas / Page Background - Lighter for visibility */}
        <mesh>
          <planeGeometry args={[4, 2.8]} />
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.8} transparent opacity={0} />
        </mesh>

        {/* Title Bar: ZEYAD ELASAD */}
        <mesh position={[0, 0.85, 0.05]}>
          <planeGeometry args={[3.6, 0.45]} />
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.2} transparent opacity={0} />
        </mesh>

        {/* Content Section: Hero Image Area */}
        <mesh position={[-0.9, 0.05, 0.05]}>
          <planeGeometry args={[1.6, 1]} />
          <meshStandardMaterial color="#f1f5f9" transparent opacity={0} />
        </mesh>

        {/* Content Section: Text Lines Area */}
        {[0.35, 0.15, -0.05, -0.25, -0.45, -0.65].map((y, i) => (
          <mesh key={i} position={[0.9, y, 0.05]}>
            <planeGeometry args={[1.8, 0.08]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#8b5cf6" : "#06b6d4"} transparent opacity={0} />
          </mesh>
        ))}

        {/* Footer Area */}
        <mesh position={[0, -1.1, 0.05]}>
          <planeGeometry args={[3.6, 0.3]} />
          <meshStandardMaterial color="#e2e8f0" opacity={0.6} transparent />
        </mesh>
      </group>

      {/* Floating Tech Tags / Code Elements */}
      {['<>', '{}', 'JS', 'React', '=>', 'Web'].map((tag, i) => (
        <Float key={i} speed={4} rotationIntensity={3} floatIntensity={2} 
               position={[(Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, 2]}>
          <mesh>
            <boxGeometry args={[0.4, 0.2, 0.1]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#06b6d4" : "#8b5cf6"} emissive={i % 2 === 0 ? "#06b6d4" : "#8b5cf6"} emissiveIntensity={1} />
          </mesh>
        </Float>
      ))}

      <gridHelper args={[40, 40, "#06b6d4", "#e2e8f0"]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -2.5]} />
    </group>
  );
}

const cards = [
  {
    title: "Visionary Strategy",
    desc: "I don't just build; I strategize for longevity and global impact.",
    icon: <Target color="#06b6d4" size={36} />,
    accent: "#06b6d4",
    bg: "radial-gradient(circle at top right, rgba(6,182,212,0.12), transparent 70%)"
  },
  {
    title: "Scalable Architecture",
    desc: "Systems built to handle millions with zero friction.",
    icon: <Rocket color="#8b5cf6" size={36} />,
    accent: "#8b5cf6",
    bg: "radial-gradient(circle at bottom left, rgba(139,92,246,0.12), transparent 70%)"
  },
  {
    title: "Pixel Perfection",
    desc: "Every detail matters. I obsess over the 1% for 100% satisfaction.",
    icon: <Heart color="#f43f5e" size={36} />,
    accent: "#f43f5e",
    bg: "radial-gradient(circle at center, rgba(244,63,94,0.12), transparent 70%)"
  },
  {
    title: "Uncompromising Quality",
    desc: "Secure, performant, and reliable engineering standards.",
    icon: <Shield color="#10b981" size={36} />,
    accent: "#10b981",
    bg: "radial-gradient(circle at top left, rgba(16,185,129,0.12), transparent 70%)"
  }
];

export default function BentoFeatures() {
  return (
    <section id="philosophy" className="section philosophy-section">
      <div className="container">
        <AnimatedSection type="fade-up">
          <div className="section-label-row">
            <span className="section-badge">PHILOSOPHY</span>
          </div>
          <h2 className="philosophy-title">Designed for <span className="text-gradient">Humanity.</span></h2>
          <p className="philosophy-subtitle">Every line of code I write is a commitment to the human on the other side of the screen.</p>
        </AnimatedSection>

        <div className="philosophy-layout">
          {/* Left: Cards Grid */}
          <div className="bento-grid">
            {cards.map((card, i) => (
              <AnimatedSection key={card.title} type="fade-up" delay={i * 100}>
                <div className="bento-card" style={{ '--card-accent': card.accent, background: card.bg } as React.CSSProperties}>
                  <div className="bento-card-icon">{card.icon}</div>
                  <h3 className="bento-card-title">{card.title}</h3>
                  <p className="bento-card-desc">{card.desc}</p>
                  <div className="bento-card-glow" />
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Right: Three.js Canvas */}
          <AnimatedSection type="zoom-in" delay={200}>
            <div className="three-canvas-wrapper">
              <div className="canvas-label">Interactive 3D</div>
              <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                dpr={[1, 1.5]}
                gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
              >
                <PhilosophyScene />
              </Canvas>
              <div className="canvas-tagline">Move your mouse to interact</div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <style jsx>{`
        .philosophy-section {
          padding: 120px 0;
          position: relative;
          overflow: hidden;
          background: var(--bg-secondary);
        }

        .section-label-row { margin-bottom: 16px; }
        .section-badge {
          font-size: 0.7rem;
          font-weight: 900;
          letter-spacing: 5px;
          color: var(--accent);
          text-transform: uppercase;
          border: 1px solid rgba(6,182,212,0.3);
          padding: 6px 14px;
          border-radius: 100px;
        }

        .philosophy-title {
          font-size: clamp(3rem, 7vw, 5rem);
          font-weight: 950;
          color: var(--text);
          letter-spacing: -2px;
          margin: 20px 0 16px;
          line-height: 1;
        }
        .philosophy-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          max-width: 560px;
          line-height: 1.7;
          margin-bottom: 70px;
        }

        .philosophy-layout {
          display: grid;
          grid-template-columns: 1fr 480px;
          gap: 50px;
          align-items: center;
        }

        .bento-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .bento-card {
          position: relative;
          padding: 36px;
          border-radius: 28px;
          border: 1px solid rgba(255,255,255,0.07);
          overflow: hidden;
          cursor: default;
          transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
          min-height: 220px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .bento-card:hover {
          border-color: var(--card-accent, var(--accent));
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.3), 0 0 30px color-mix(in srgb, var(--card-accent, #06b6d4) 15%, transparent);
        }
        .bento-card-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 80% 20%, color-mix(in srgb, var(--card-accent, #06b6d4) 8%, transparent), transparent 60%);
          pointer-events: none;
          transition: opacity 0.3s;
        }
        .bento-card-icon {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.08);
          margin-bottom: 4px;
        }
        .bento-card-title {
          font-size: 1.2rem;
          font-weight: 900;
          color: var(--text);
          letter-spacing: -0.5px;
        }
        .bento-card-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .three-canvas-wrapper {
          position: relative;
          height: 480px;
          border-radius: 40px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(0,0,0,0.3);
          backdrop-filter: blur(10px);
        }
        .canvas-label {
          position: absolute;
          top: 20px;
          left: 20px;
          z-index: 10;
          font-size: 0.65rem;
          font-weight: 900;
          letter-spacing: 3px;
          color: var(--accent);
          text-transform: uppercase;
          border: 1px solid rgba(6,182,212,0.3);
          padding: 5px 12px;
          border-radius: 100px;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(10px);
        }
        .canvas-tagline {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          font-size: 0.7rem;
          color: rgba(255,255,255,0.3);
          letter-spacing: 2px;
          text-transform: uppercase;
          white-space: nowrap;
        }

        @media (max-width: 1100px) {
          .philosophy-layout { grid-template-columns: 1fr; }
          .three-canvas-wrapper { height: 380px; }
        }
        @media (max-width: 640px) {
          .bento-grid { grid-template-columns: 1fr; }
          .philosophy-section { padding: 80px 0; }
          .bento-card { min-height: auto; padding: 28px; }
          .three-canvas-wrapper { height: 320px; border-radius: 28px; }
        }
      `}</style>
    </section>
  );
}
