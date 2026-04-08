"use client";

import React from 'react';
import { ArrowUpRight, Mail, Globe, Sparkles, Link } from 'lucide-react'; // Fallback icons

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      padding: '120px 24px 60px',
      background: 'var(--bg-primary)',
      borderTop: '1px solid rgba(255,,255,255,0.05)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        
        {/* Elite CTA */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-end',
          marginBottom: '100px',
          flexWrap: 'wrap',
          gap: '40px'
        }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '8px 16px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '100px',
              color: 'var(--accent-cyan)',
              fontSize: '0.65rem',
              fontWeight: '800',
              letterSpacing: '2px',
              marginBottom: '24px',
              textTransform: 'uppercase'
            }}>
              <Sparkles size={12} /> AVAILABLE NOW
            </div>
            <h2 style={{ 
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
              fontWeight: '800', 
              color: '#fff', 
              letterSpacing: '-2px',
              lineHeight: 1,
              margin: 0
            }}>
              Let's create something <span className="text-gradient">extraordinary.</span>
            </h2>
          </div>

          <a href="mailto:hello@zeyad.me" className="footer-contact-btn">
            Get in Touch <ArrowUpRight size={20} />
          </a>
        </div>

        {/* Bottom Section */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          paddingTop: '60px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          color: 'var(--text-secondary)',
          fontSize: '0.85rem',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
             © {currentYear} ZEYAD ELASSAD. ALL RIGHTS RESERVED.
          </div>
          
          <div style={{ display: 'flex', gap: '30px', fontWeight: '600' }}>
            <a href="#" className="footer-link">GITHUB</a>
            <a href="#" className="footer-link">LINKEDIN</a>
            <a href="#" className="footer-link">TWITTER</a>
          </div>
        </div>

      </div>

      <style jsx>{`
        .footer-contact-btn {
          padding: 24px 48px;
          background: #fff;
          color: #000;
          border-radius: 100px;
          font-weight: 800;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .footer-contact-btn:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 20px 40px rgba(255,255,255,0.2);
        }

        .footer-link {
          color: rgba(255,255,255,0.4);
          transition: all 0.3s ease;
          letter-spacing: 1px;
          font-size: 0.75rem;
        }
        .footer-link:hover {
          color: #fff;
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .footer-contact-btn { width: 100%; justify-content: center; }
        }
      `}</style>
    </footer>
  );
}
