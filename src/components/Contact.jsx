import React from 'react';
import { Mail, ArrowUpRight, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import sunsetSceneImg from '../assets/images/sunset-contact.jpg';
import './Contact.css';

export default function Contact() {
  return (
    <section className="section-wrapper ghibli-sunset-contact-world" id="contact">
      {/* Sunset Atmospheric Light Glow */}
      <div className="sunset-atmosphere-overlay">
        <div className="sunset-horizon-glow"></div>
        <div className="sunset-sunbeam-fan"></div>
      </div>

      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header sunset-scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet sunset-bullet"></span>
            <span>SCENE 08 // SUNSET HORIZON</span>
          </div>
          <h2 className="scene-title sunset-title">Let's build something.</h2>
          <p className="scene-subtitle sunset-subtitle">
            I'm always interested in interesting projects, technical collaborations, hackathons, open-source work and conversations around software and AI.
          </p>
        </div>

        {/* Sunset Two-Column Presentation: Artwork Stage + Illustrated Action Plaque */}
        <div className="sunset-stage-grid">
          {/* Left: Hand-painted Ghibli Sunset Scene with Sk Shahriar */}
          <div className="sunset-artwork-column">
            <div className="sunset-artwork-card">
              <img 
                src={sunsetSceneImg} 
                alt="Hand-painted Studio Ghibli sunset illustration of Sk Shahriar standing on a grassy hilltop overlooking the mountain valley and glowing horizon" 
                className="sunset-artwork-img"
              />
            </div>
          </div>

          {/* Right: Illustrated Communication Placard */}
          <div className="sunset-actions-column">
            <div className="sunset-contact-placard">
              <div className="placard-top-header">
                <span className="mono-text placard-stamp">DISPATCH STATION // OPEN FREQUENCIES</span>
                <span className="ghibli-stamp sunset-stamp">
                  <Sparkles size={12} />
                  <span>Always Open to Build</span>
                </span>
              </div>

              <p className="placard-narrative handwritten">
                "Whether it's an ambitious hackathon idea, an AI system to design, or exploring engineering concepts together — feel free to reach out!"
              </p>

              {/* Three Illustrated Action Links */}
              <div className="sunset-illustrated-links-list">
                {/* 1. Direct Email (Clickable mailto, no plain-text email address displayed) */}
                <a 
                  href="mailto:skshahriar66@gmail.com" 
                  className="sunset-paper-link-btn primary-mail-btn"
                  id="contact-email-btn"
                >
                  <div className="paper-btn-icon-wrap">
                    <Mail size={20} className="paper-btn-icon" />
                  </div>
                  <div className="paper-btn-content">
                    <span className="paper-btn-sub mono-text">DIRECT CORRESPONDENCE</span>
                    <span className="paper-btn-label">Email Me →</span>
                  </div>
                  <ArrowUpRight size={18} className="paper-btn-arrow" />
                </a>

                {/* 2. LinkedIn Profile */}
                <a 
                  href="https://linkedin.com/in/sk-shahriar-s66" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="sunset-paper-link-btn"
                  id="contact-linkedin-btn"
                >
                  <div className="paper-btn-icon-wrap">
                    <LinkedinIcon size={20} className="paper-btn-icon" />
                  </div>
                  <div className="paper-btn-content">
                    <span className="paper-btn-sub mono-text">PROFESSIONAL NETWORK</span>
                    <span className="paper-btn-label">LinkedIn Profile →</span>
                  </div>
                  <ArrowUpRight size={18} className="paper-btn-arrow" />
                </a>

                {/* 3. GitHub Repositories */}
                <a 
                  href="https://github.com/Sahi76y" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="sunset-paper-link-btn"
                  id="contact-github-btn"
                >
                  <div className="paper-btn-icon-wrap">
                    <GithubIcon size={20} className="paper-btn-icon" />
                  </div>
                  <div className="paper-btn-content">
                    <span className="paper-btn-sub mono-text">OPEN SOURCE CODE</span>
                    <span className="paper-btn-label">GitHub Repositories →</span>
                  </div>
                  <ArrowUpRight size={18} className="paper-btn-arrow" />
                </a>
              </div>

              {/* Station Footer Memo */}
              <div className="placard-footer-memo">
                <span className="memo-dot"></span>
                <span className="mono-text memo-status">STATUS: ACTIVELY EXPLORING COLLABORATIONS & OPPORTUNITIES</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
