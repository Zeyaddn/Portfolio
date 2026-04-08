"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Zap, ArrowRight, Globe, Mail, Link } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [mounted, setMounted] = useState(false);
  
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / Math.max(1, totalHeight)) * 100;
        setScrollProgress(progress);
      });
    };
    const handleResize = () => {
      const desktop = window.innerWidth > 992;
      setIsDesktop(desktop);
      if (desktop) setMobileMenuOpen(false);
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!logoRef.current || !isDesktop) return;
      const rect = logoRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance < 80) {
        logoRef.current.style.transform = `translate3d(${deltaX * 0.25}px, ${deltaY * 0.25}px, 0)`;
      } else {
        logoRef.current.style.transform = `translate3d(0, 0, 0)`;
      }
    };

    handleResize();
    setMounted(true);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDesktop]);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Features', href: '#features' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  if (!mounted) return null;

  return (
    <>
      <div style={{
        position: 'fixed', top: 0, left: 0,
        width: `${scrollProgress}%`, height: '2px',
        background: 'var(--accent-cyan)', zIndex: 2005,
        transition: 'width 0.1s ease-out'
      }} />

      <nav style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 2000,
        padding: scrolled || mobileMenuOpen ? '15px 0' : '30px 0',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        background: scrolled || mobileMenuOpen ? 'rgba(5, 5, 5, 0.9)' : 'transparent',
        backdropFilter: scrolled || mobileMenuOpen ? 'blur(20px)' : 'none',
        borderBottom: scrolled || mobileMenuOpen ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}>
        <div className="container" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          {/* Logo */}
          <div 
            ref={logoRef}
            style={{
              fontSize: '1.2rem', fontWeight: '800', letterSpacing: '-0.5px',
              color: '#fff', display: 'flex', alignItems: 'center', gap: '8px',
              cursor: 'pointer', transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              fontFamily: 'var(--font-sans) !important'
            }} 
            onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }}
          >
            <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '950', fontSize: '1rem', color: '#000' }}>Z</div>
            ZEYAD<span style={{ color: 'var(--accent-cyan)' }}>.</span>
          </div>
          
          <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
            {isDesktop && (
              <div style={{ display: 'flex', gap: '30px' }}>
                {navLinks.map(link => (
                  <a key={link.name} href={link.href} style={{ 
                    fontSize: '0.78rem', fontWeight: '700', 
                    color: scrolled ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.5)', 
                    transition: 'all 0.25s', textTransform: 'uppercase', letterSpacing: '1.5px'
                  }} onMouseOver={e => e.currentTarget.style.color = '#fff'} onMouseOut={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = scrolled ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.5)';
                  }}>
                    {link.name}
                  </a>
                ))}
              </div>
            )}

            {isDesktop && (
              <a href="#contact" className="btn-navbar-luxe">
                HIRE ME <Zap size={13} fill="currentColor" style={{ marginLeft: '4px' }} />
              </a>
            )}

            {/* Mobile Toggle - Ensure higher Z and Visibility */}
            {!isDesktop && (
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                style={{ 
                  background: 'none', border: 'none', color: '#fff', cursor: 'pointer',
                  zIndex: 2010, position: 'relative', padding: '10px', transition: 'transform 0.3s'
                }}
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            )}
          </div>
        </div>

        {/* Professional Mobile Flyout */}
        <div style={{
          position: 'fixed', top: 0, right: 0,
          width: '100%', height: '100vh', 
          background: '#050505', 
          zIndex: 1999,
          padding: '120px 40px', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between',
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-100%)', // Side slide vs Top slide
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {navLinks.map((link, i) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: '3.2rem', fontWeight: '800', color: '#fff',
                  opacity: mobileMenuOpen ? 1 : 0, 
                  transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1 + 0.2}s`,
                  letterSpacing: '-2px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px'
                }}
              >
                {link.name} <ArrowRight size={24} style={{ opacity: 0.3 }} />
              </a>
            ))}
          </div>

          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '40px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            opacity: mobileMenuOpen ? 1 : 0,
            transition: 'all 0.6s ease 0.8s'
          }}>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Globe size={20} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }} />
              <Mail size={20} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }} />
              <Link size={20} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }} />
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: '700', letterSpacing: '1px' }}>
              ZEYAD ELASSAD © 2026
            </div>
          </div>
        </div>
      </nav>
      
      <style jsx>{`
        .btn-navbar-luxe {
          padding: 12px 26px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 100px;
          color: #fff;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        .btn-navbar-luxe::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }
        .btn-navbar-luxe:hover {
          background: #fff;
          color: #000;
          border-color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(255,255,255,0.15);
        }
        .btn-navbar-luxe:hover::before { transform: translateX(100%); }
        
        button:active { transform: scale(0.9); }
      `}</style>
    </>
  );
}
