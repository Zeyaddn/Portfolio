"use client";

import React, { useEffect, useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: "Ahmed Hassan",
    role: "CEO at TechVision",
    text: "Zeyad transformed our online presence. His 3D web expertise provided us with a platform that outshines our competitors.",
    rating: 5,
    accent: "#06b6d4",
  },
  {
    name: "Sarah Jenkins",
    role: "Product Manager",
    text: "Working with Zeyad was an absolute pleasure. He delivered a flawless, highly performant React application ahead of schedule.",
    rating: 5,
    accent: "#8b5cf6",
  },
  {
    name: "Omar Farouk",
    role: "Startup Founder",
    text: "The architectural decisions and modern aesthetic Zeyad brought to our project were game-changing. Highly recommended.",
    rating: 5,
    accent: "#f43f5e",
  },
  {
    name: "Laila Mahmoud",
    role: "E-commerce Owner",
    text: "The attention to detail and the smooth animations Zeyad implemented made our conversion rate skyrocket. Truly a master of his craft.",
    rating: 5,
    accent: "#10b981",
  },
  {
    name: "John Doe",
    role: "Tech Lead",
    text: "Incredible performance and clean code. Zeyad is one of the few developers who truly understands the intersection of design and code.",
    rating: 5,
    accent: "#f59e0b",
  },
  {
    name: "Mona Ali",
    role: "Creative Director",
    text: "The 3D interactions are mind-blowing. Our clients are always impressed by the fluidity of the site.",
    rating: 5,
    accent: "#ec4899",
  }
];

export default function Testimonials() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Double the reviews for a seamless loop
  const doubledReviews = [...reviews, ...reviews];

  return (
    <section id="testimonials" className="section testimonials-infinite">
      <div className="container">
        <AnimatedSection type="fade-up">
          <div className="section-header-centered">
            <span className="badge">TESTIMONIALS</span>
            <h2 className="title">Client <span className="text-gradient">Voices.</span></h2>
          </div>
        </AnimatedSection>
      </div>

      <div className="infinite-container">
        <div className="marquee">
          <div className="marquee-content">
            {doubledReviews.map((review, i) => (
              <div key={i} className="test-card-glass" style={{ '--accent': review.accent } as React.CSSProperties}>
                <div className="card-header">
                  <div className="quote-badge" style={{ background: `${review.accent}15` }}>
                    <Quote size={20} color={review.accent} />
                  </div>
                  <div className="stars">
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star key={idx} size={14} fill={review.accent} color={review.accent} />
                    ))}
                  </div>
                </div>

                <p className="test-text">"{review.text}"</p>

                <div className="card-footer">
                  <div className="user-info">
                    <div className="avatar" style={{ background: `linear-gradient(135deg, ${review.accent}, transparent)` }}>
                      {review.name[0]}
                    </div>
                    <div>
                      <h4 className="user-name">{review.name}</h4>
                      <p className="user-role">{review.role}</p>
                    </div>
                  </div>
                </div>
                
                <div className="card-shine" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .testimonials-infinite {
          padding: 140px 0;
          background: transparent;
          overflow: hidden;
        }

        .section-header-centered { text-align: center; margin-bottom: 80px; }
        .badge {
          font-size: 0.7rem; font-weight: 900; letter-spacing: 5px; color: var(--accent);
          text-transform: uppercase; border: 1px solid rgba(6,182,212,0.3);
          padding: 6px 14px; border-radius: 100px; display: inline-block; margin-bottom: 20px;
        }
        .title { font-size: clamp(2.5rem, 6vw, 4.5rem); font-weight: 950; color: var(--text); letter-spacing: -2px; }

        .infinite-container {
          position: relative;
          width: 100%;
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }

        .marquee {
          display: flex;
          width: fit-content;
          animation: scroll 40s linear infinite;
        }

        .marquee:hover { animation-play-state: paused; }

        .marquee-content {
          display: flex;
          gap: 30px;
          padding: 20px 0;
        }

        .test-card-glass {
          width: 400px;
          padding: 40px;
          border-radius: 35px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }

        .test-card-glass:hover {
          background: var(--bg-secondary);
          transform: translateY(-10px) scale(1.02);
          border-color: var(--accent);
          box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.1);
        }

        .card-header { display: flex; justify-content: space-between; align-items: center; }
        .quote-badge { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; }
        .stars { display: flex; gap: 4px; }

        .test-text {
          font-size: 1.1rem; color: var(--text-secondary); line-height: 1.7;
          font-style: italic; margin: 30px 0; flex-grow: 1;
        }

        .user-info { display: flex; align-items: center; gap: 15px; }
        .avatar {
          width: 45px; height: 45px; border-radius: 12px; display: flex;
          align-items: center; justify-content: center; font-weight: 900;
          color: white; border: 1px solid rgba(255,255,255,0.1);
        }
        .user-name { font-size: 1rem; font-weight: 900; color: var(--text); }
        .user-role { font-size: 0.75rem; color: var(--accent); text-transform: uppercase; letter-spacing: 1px; }

        .card-shine {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, transparent, rgba(255,255,255,0.05), transparent);
          transform: translateX(-100%); transition: 0.6s;
        }
        .test-card-glass:hover .card-shine { transform: translateX(100%); }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
          .test-card-glass { width: 300px; padding: 30px; }
          .test-text { font-size: 1rem; }
        }
      `}</style>
    </section>
  );
}
