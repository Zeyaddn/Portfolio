"use client";

import React from 'react';
import { Mail, Globe, Link as LinkIcon, ArrowUp, Zap, X, Link } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-master">
      <div className="container">
        
        <div className="footer-main-row">
           <div className="footer-brand-side">
              <div className="footer-logo">
                 <div className="logo-box-mini"><Zap size={16} fill="currentColor" /></div>
                 <span>ZEYAD ELASSAD</span>
              </div>
              <p className="footer-tagline">
                 Architecting high-performance digital solutions with intentionality and precision. Available for global partnerships.
              </p>
           </div>

           <div className="footer-nav-side">
              <div className="footer-col">
                 <h3>NAVIGATION</h3>
                 <a href="#hero">Home</a>
                 <a href="#projects">Works</a>
                 <a href="#skills">Skills</a>
                 <a href="#contact">Contact</a>
              </div>
              <div className="footer-col">
                 <h3>SOCIAL CONNECT</h3>
                 <a href="https://github.com/zeyaddn" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile"><Link size={16} /> GitHub</a>
                 <a href="https://linkedin.com/in/zeyadelassad" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile"><Globe size={16} /> LinkedIn</a>
                 <a href="https://x.com/zeyadelassad" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter) Profile"><X size={16} /> X / Twitter</a>
                 <a href="mailto:zeyadkassem83@gmail.com" aria-label="Send Email"><Mail size={16} /> Email</a>
              </div>
           </div>
        </div>

        <div className="footer-bottom-row">
           <div className="copyright">
              © {currentYear} ZEYAD ELASSAD. ALL RIGHTS RESERVED.
           </div>
           
           <button className="back-to-top-btn" onClick={scrollToTop} aria-label="Scroll back to top of the page">
              <span>BACK TO TOP</span>
              <ArrowUp size={18} />
           </button>
        </div>

      </div>

      <style jsx>{`
        .footer-master {
          background: transparent;
          padding: 100px 0 60px;
          border-top: 1px solid var(--glass-border);
          position: relative;
        }

        .footer-main-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          margin-bottom: 80px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 950;
          font-size: 1.2rem;
          margin-bottom: 25px;
          color: var(--text);
        }
        .logo-box-mini {
          width: 32px; height: 32px;
          background: var(--text);
          color: var(--bg);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
        }
        .footer-tagline {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 400px;
        }

        .footer-nav-side {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 40px;
        }
        .footer-col h3 {
          font-size: 0.7rem;
          font-weight: 900;
          color: var(--accent);
          letter-spacing: 2px;
          margin-bottom: 25px;
        }
        .footer-col a {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 16px;
          transition: 0.3s;
        }
        .footer-col a:hover { color: var(--text); transform: translateX(5px); }

        .footer-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 40px;
          border-top: 1px solid var(--glass-border);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .back-to-top-btn {
          background: none; border: none; color: var(--text);
          display: flex; align-items: center; gap: 12px;
          font-weight: 900; letter-spacing: 1px; cursor: pointer;
          transition: 0.3s;
        }
        .back-to-top-btn:hover { color: var(--accent); transform: translateY(-5px); }

        @media (max-width: 900px) {
          .footer-main-row { grid-template-columns: 1fr; gap: 60px; }
          .footer-nav-side { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .footer-bottom-row { flex-direction: column; gap: 30px; text-align: center; }
          .footer-nav-side { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
}
