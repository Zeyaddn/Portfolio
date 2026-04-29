"use client";

import React, { useState, useEffect } from 'react';
import { Sun, Moon, Zap, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');

    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Works', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`nav-master ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-wrap">
        <a href="#hero" className="nav-brand" aria-label="Zeyad Elassad - Back to Home">
          <div className="logo-icon-wrap"><Zap size={20} fill="currentColor" /></div>
          <span>ZEYAD</span>
        </a>

        <div className="nav-desktop">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="nav-link-item">{link.name}</a>
          ))}
          <a href="#contact" className="nav-cta-btn">LET&apos;S TALK</a>
        </div>

        <div className="nav-mobile-trigger">
          <button onClick={() => setMobileMenu(!mobileMenu)} className="menu-btn" aria-label={mobileMenu ? "Close Menu" : "Open Menu"}>
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenu && (
        <div className="mobile-overlay">
          <button className="mobile-close-btn" onClick={() => setMobileMenu(false)}>
            <X size={32} />
          </button>
          <div className="mobile-links">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenu(false)} className="mobile-link">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileMenu(false)} className="mobile-cta">START PROJECT</a>
          </div>
        </div>
      )}

      <style jsx>{`
        .nav-master {
          position: fixed;
          top: 0; left: 0; width: 100%;
          z-index: 1000;
          padding: 25px 0;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-scrolled {
          padding: 15px 0;
          background: var(--nav-bg);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
        }

        .nav-wrap {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          font-weight: 900;
          font-size: 1.2rem;
          letter-spacing: -0.5px;
        }
        .logo-icon-wrap {
          width: 36px; height: 36px;
          background: var(--text);
          color: var(--bg);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
        }

        .nav-desktop {
          display: flex;
          align-items: center;
          gap: 35px;
        }
        .nav-link-item {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          transition: 0.3s;
        }
        .nav-link-item:hover { color: var(--text); }

        .theme-toggle {
          background: none; border: none; color: var(--text);
          cursor: pointer; display: flex; align-items: center;
          padding: 8px; border-radius: 50%;
          transition: 0.3s;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
        }
        .theme-toggle:hover { transform: rotate(15deg) scale(1.1); }

        .nav-cta-btn {
          padding: 12px 24px;
          background: var(--text);
          color: var(--bg);
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 900;
          letter-spacing: 0.5px;
          transition: 0.3s;
        }
        .nav-cta-btn:hover { transform: scale(1.05); }

        .nav-mobile-trigger { display: none; }

        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg);
          padding: 80px 20px;
          height: 100vh;
          width: 100vw;
        }
        .mobile-close-btn {
          position: absolute;
          top: 30px;
          right: 30px;
          background: none;
          border: none;
          color: var(--text);
          cursor: pointer;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--glass-border);
          border-radius: 50%;
        }
        .mobile-links { display: flex; flex-direction: column; align-items: center; gap: 30px; width: 100%; }
        .mobile-link { 
          font-size: 2rem; 
          font-weight: 950; 
          color: var(--text); 
          text-transform: uppercase; 
          letter-spacing: -1px;
          transition: 0.3s;
        }
        .mobile-link:hover { color: var(--accent); transform: scale(1.1); }
        .mobile-cta { 
          margin-top: 20px;
          padding: 20px 40px; 
          background: var(--text); 
          color: var(--bg); 
          border-radius: 100px; 
          font-weight: 950; 
          text-transform: uppercase;
          width: 100%;
          max-width: 300px;
          text-align: center;
        }

        @media (max-width: 900px) {
          .nav-desktop { display: none; }
          .nav-mobile-trigger { display: flex; align-items: center; }
          .menu-btn { background: none; border: none; color: var(--text); cursor: pointer; }
        }
      `}</style>
    </nav>
  );
}
