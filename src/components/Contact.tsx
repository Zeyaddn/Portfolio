"use client";

import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { Send, CheckCircle2, Loader2, Mail } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/zeyadkassem83@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section id="contact" className="section container">
        <AnimatedSection>
          <div className="glass success-card-premium">
            <div className="success-icon-glow">
              <CheckCircle2 size={70} strokeWidth={1.5} />
            </div>
            <h2 className="success-title">Message Sent!</h2>
            <p className="success-text">Thank you for reaching out. I'll get back to you as soon as possible.</p>
            <button onClick={() => setStatus('idle')} className="re-send-btn">Send Another</button>
          </div>
        </AnimatedSection>
        <style jsx>{`
          .success-card-premium {
            max-width: 500px;
            margin: 60px auto;
            padding: 60px 30px;
            border-radius: 35px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            background: rgba(10, 10, 12, 0.8);
            border: 1px solid var(--accent-cyan);
            box-shadow: 0 30px 60px -20px rgba(0,0,0,0.8);
          }
          .success-icon-glow { color: var(--accent-cyan); margin-bottom: 24px; filter: drop-shadow(0 0 10px var(--accent-cyan)); }
          .success-title { font-size: 2rem; font-weight: 950; color: #fff; margin-bottom: 12px; }
          .success-text { font-size: 1rem; color: var(--text-secondary); margin-bottom: 30px; line-height: 1.6; }
          .re-send-btn { padding: 14px 35px; background: #fff; color: #000; border-radius: 100px; font-weight: 900; cursor: pointer; border: none; }
        `}</style>
      </section>
    );
  }

  return (
    <section id="contact" className="section container" style={{ paddingBottom: '120px' }}>
      <div className="contact-grid-modern">
        {/* Info Column */}
        <div className="contact-info-panel">
          <AnimatedSection>
            <div className="contact-header">
              <h2 className="contact-title-compact">
                Let's build <br />
                <span className="text-grad-premium">something amazing.</span>
              </h2>
              <p className="contact-desc-compact">
                Ready to take your digital presence to the next level? Get in touch and let's craft the perfect solution.
              </p>
            </div>
            
            <div className="glass contact-pill">
              <div className="pill-icon"><Mail size={20} /></div>
              <div className="pill-data">
                <span className="pill-label">Email Me</span>
                <span className="pill-val">zeyadkassem83@gmail.com</span>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Form Column */}
        <div className="contact-form-panel">
          <AnimatedSection delay="200">
            <form onSubmit={handleSubmit} className="glass contact-form-glass">
              <input type="hidden" name="_subject" value="New Inquiry from Portfolio!" />
              
              <div className="input-row">
                <div className="input-wrap">
                  <label className="input-label">Name</label>
                  <input type="text" name="Client_Name" required placeholder="Your Name" className="modern-input" />
                </div>
                <div className="input-wrap">
                  <label className="input-label">Email</label>
                  <input type="email" name="Reply_To_Email" required placeholder="Your Email" className="modern-input" />
                </div>
              </div>

              <div className="input-wrap">
                <label className="input-label">Message</label>
                <textarea name="Project_Details" required rows={4} placeholder="How can I help?" className="modern-input textarea"></textarea>
              </div>

              <button type="submit" disabled={status === 'loading'} className="modern-submit-btn" aria-label={status === 'loading' ? "Sending message" : "Send message"}>
                {status === 'loading' ? <Loader2 className="spin" size={22} /> : <>Send Message <Send size={20} /></>}
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>

      <style jsx>{`
        .contact-grid-modern {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 60px;
          align-items: center;
        }

        .contact-title-compact {
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 950;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 20px;
          letter-spacing: -2px;
        }
        .contact-desc-compact {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 40px;
          max-width: 450px;
          opacity: 0.8;
        }
        
        .contact-pill {
          padding: 20px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          border: 1px solid rgba(255,255,255,0.05);
          width: fit-content;
        }
        .pill-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: rgba(6, 182, 212, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-cyan);
        }
        .pill-data { display: flex; flex-direction: column; }
        .pill-label { font-size: 0.7rem; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; }
        .pill-val { font-size: 1rem; font-weight: 900; color: #fff; }

        .contact-form-glass {
          padding: 40px;
          border-radius: 32px;
          background: rgba(255,255,255,0.01);
          border: 1px solid rgba(255,255,255,0.06);
          display: flex;
          flex-direction: column;
          gap: 24px;
          box-shadow: 0 30px 60px -20px rgba(0,0,0,0.5);
        }
        .input-row { display: flex; gap: 20px; }
        .input-wrap { flex: 1; display: flex; flex-direction: column; gap: 8px; }
        .input-label { font-size: 0.85rem; color: #fff; font-weight: 800; opacity: 0.8; }
        .modern-input {
          width: 100%;
          padding: 16px 20px;
          background: rgba(0,0,0,0.4);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          color: #fff;
          font-size: 1rem;
          outline: none;
          transition: 0.3s;
          font-family: inherit;
        }
        .modern-input:focus { border-color: var(--accent-cyan); background: rgba(0,0,0,0.6); }
        .textarea { resize: none; }

        .modern-submit-btn {
          width: 100%;
          padding: 18px;
          background: var(--accent-cyan);
          color: #000;
          border: none;
          border-radius: 100px;
          font-size: 1.1rem;
          font-weight: 950;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modern-submit-btn:hover:not(:disabled) { transform: translateY(-3px); filter: brightness(1.1); box-shadow: 0 15px 30px -5px rgba(6, 182, 212, 0.4); }
        
        .text-grad-premium { background: linear-gradient(to right, #06b6d4, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .spin { animation: v3-spin 1s linear infinite; }
        @keyframes v3-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        @media (max-width: 1024px) {
          .contact-grid-modern { grid-template-columns: 1fr; gap: 50px; text-align: center; }
          .contact-title-compact, .contact-desc-compact { text-align: center !important; margin-left: auto; margin-right: auto; }
          .contact-pill { margin: 0 auto; }
          .contact-form-glass { padding: 30px; border-radius: 24px; }
        }
        @media (max-width: 640px) {
          .input-row { flex-direction: column; gap: 16px; }
          .contact-title-compact { font-size: 2.5rem; }
          .modern-input { font-size: 16px; }
        }
      `}</style>
    </section>
  );
}
