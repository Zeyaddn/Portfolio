"use client";

import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { Send, CheckCircle2, Loader2, Mail, MapPin, Clock } from 'lucide-react';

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
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) setStatus('success'); else setStatus('error');
    } catch (error) { setStatus('error'); }
  };

  if (status === 'success') {
    return (
      <section id="contact" className="section contact-master-v3">
        <div className="container">
          <AnimatedSection>
            <div className="glass success-card-v3">
              <div className="success-icon-pro-v3 shadow-glow"><CheckCircle2 size={40} /></div>
              <h2 className="success-title-v3">Transmission Success!</h2>
              <p className="success-text-v3">Your inquiry has been received. I will reach out to you within 24 hours.</p>
              <button onClick={() => setStatus('idle')} className="btn-reset-pro">BACK TO FORM</button>
            </div>
          </AnimatedSection>
        </div>
        <style jsx>{`
          .success-card-v3 {
            max-width: 600px; margin: 0 auto; padding: 80px 40px;
            text-align: center; border-radius: 40px;
          }
          .success-icon-pro-v3 {
            width: 80px; height: 80px; background: #10b981; color: #fff;
            border-radius: 50%; display: flex; align-items: center; justify-content: center;
            margin: 0 auto 30px;
          }
          .shadow-glow { box-shadow: 0 20px 40px rgba(16,185,129,0.3); }
          .success-title-v3 { font-size: 2.2rem; font-weight: 950; color: var(--text); margin-bottom: 15px; }
          .success-text-v3 { color: var(--text-secondary); margin-bottom: 40px; font-size: 1.1rem; }
          .btn-reset-pro { padding: 18px 40px; background: var(--text); color: var(--bg); font-weight: 900; border-radius: 100px; border: none; cursor: pointer; }
        `}</style>
      </section>
    );
  }

  return (
    <section id="contact" className="section contact-master-v3">
      <div className="container">
        <div className="contact-layout-split">
          
          <div className="contact-editorial-side stagger">
             <span className="section-label">GET IN TOUCH</span>
             <h2 className="section-title">Ready for your <span className="text-gradient">Next Chapter?</span></h2>
             
             <div className="editorial-channels">
                <div className="channel-box-v3 glass">
                   <div className="channel-icon-v3"><Mail size={20} /></div>
                   <div className="channel-info-v3">
                      <span className="channel-tag">DIRECT EMAIL</span>
                      <a href="mailto:zeyadkassem83@gmail.com" className="channel-data-pro">zeyadkassem83@gmail.com</a>
                   </div>
                </div>
                <div className="channel-box-v3 glass">
                   <div className="channel-icon-v3"><MapPin size={20} /></div>
                   <div className="channel-info-v3">
                      <span className="channel-tag">LOCATION</span>
                      <span className="channel-data-pro">Mansoura, Egypt</span>
                   </div>
                </div>
             </div>
          </div>

          <div className="contact-form-side-v3">
             <AnimatedSection type="fade-up">
                <form onSubmit={handleSubmit} className="glass form-pro-v3">
                   <div className="form-row-pro-v3">
                      <div className="field-pro-v3">
                         <label>CLIENT NAME</label>
                         <input 
                            type="text" 
                            name="name"
                            placeholder="e.g. Zeyad ElAssad" 
                            required 
                         />
                      </div>
                      <div className="field-pro-v3">
                         <label>CLIENT EMAIL</label>
                         <input 
                            type="email" 
                            name="email"
                            placeholder="e.g. zeyadkassem83@gmail.com" 
                            required 
                         />
                      </div>
                   </div>
                   
                   <div className="field-pro-v3">
                      <label>TELL ME ABOUT YOUR VISION</label>
                      <textarea 
                         name="message"
                         rows={5} 
                         placeholder="Describe your project, goals, and timelines..." 
                         required
                      ></textarea>
                   </div>

                   <button type="submit" disabled={status === 'loading'} className="btn-submit-v3 shadow-glow-pro">
                      <span>{status === 'loading' ? 'TRANSMITTING...' : 'INITIATE CONTACT'}</span>
                      {status === 'loading' ? <Loader2 className="animate-spin" size={20} /> : <Send size={18} />}
                   </button>
                </form>
             </AnimatedSection>
          </div>

        </div>
      </div>

      <style jsx>{`
        .contact-master-v3 { background: transparent; position: relative; }
        
        .contact-layout-split {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: flex-start;
        }

        .section-label { font-size: 0.75rem; font-weight: 800; letter-spacing: 4px; color: var(--accent); display: block; margin-bottom: 20px; }
        .section-title { font-size: clamp(2.5rem, 5vw, 4.5rem); font-weight: 950; color: var(--text); margin-bottom: 50px; line-height: 1; }

        .editorial-channels { display: flex; flex-direction: column; gap: 20px; }
        .channel-box-v3 { display: flex; align-items: center; gap: 25px; padding: 25px; border-radius: 20px; }
        .channel-icon-v3 { width: 50px; height: 50px; background: rgba(var(--accent-rgb), 0.1); color: var(--accent); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .channel-tag { display: block; font-size: 0.65rem; font-weight: 900; letter-spacing: 2px; color: var(--text-secondary); margin-bottom: 5px; }
        .channel-data-pro { font-size: 1.1rem; font-weight: 900; color: var(--text); }

        .form-pro-v3 { padding: 50px; border-radius: 40px; display: flex; flex-direction: column; gap: 35px; }
        .form-row-pro-v3 { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
        .field-pro-v3 { display: flex; flex-direction: column; gap: 15px; }
        .field-pro-v3 label { font-size: 0.75rem; font-weight: 900; letter-spacing: 1px; color: var(--text); opacity: 0.5; }
        
        input, textarea {
          background: var(--bg-secondary);
          border: 1px solid var(--glass-border);
          padding: 20px;
          border-radius: 16px;
          color: var(--text);
          font-family: inherit;
          font-size: 1rem;
          outline: none;
          transition: 0.3s;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
        }
        input:focus, textarea:focus { border-color: var(--accent); background: var(--bg); }

        .btn-submit-v3 {
          padding: 22px;
          background: var(--text);
          color: var(--bg);
          border: none;
          border-radius: 100px;
          font-weight: 950;
          font-size: 1rem;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          cursor: pointer;
          transition: 0.4s;
          margin-top: 10px;
        }
        .btn-submit-v3:hover { transform: translateY(-5px); }
        .shadow-glow-pro { box-shadow: 0 15px 30px rgba(0,0,0,0.1); }

        @media (max-width: 1100px) {
          .contact-layout-split { grid-template-columns: 1fr; gap: 80px; }
        }
        @media (max-width: 768px) {
          .form-row-pro-v3 { grid-template-columns: 1fr; }
          .form-pro-v3 { padding: 35px 20px; }
        }
      `}</style>
    </section>
  );
}
