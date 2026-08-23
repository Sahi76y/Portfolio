import React from 'react';
import { experienceItems } from '../data/experience';
import { Users, Award, Calendar, Mic, Sparkles } from 'lucide-react';
import mentoringSceneImg from '../assets/images/mentoring-beyond-code.jpg';
import './Experience.css';

export default function Experience() {
  const getRoleIcon = (id) => {
    switch (id) {
      case 'mentor': return <Users size={18} />;
      case 'hackathon-lead': return <Sparkles size={18} />;
      case 'tech-events': return <Calendar size={18} />;
      case 'nssc-ambassador': return <Award size={18} />;
      case 'event-host': return <Mic size={18} />;
      default: return <Users size={18} />;
    }
  };

  return (
    <section className="section-wrapper border-b-subtle ghibli-beyond-code-section" id="experience">
      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet"></span>
            <span>SCENE 06 // THE PERSON BEHIND THE CODE</span>
          </div>
          <h2 className="scene-title">Beyond the Code</h2>
          <p className="scene-subtitle">
            Mentoring student builders, leading hackathon sprints, orchestrating campus innovation initiatives, and speaking.
          </p>
        </div>

        {/* Beyond Code Showcase: Mentoring Artwork Stage + Roles Cards Grid */}
        <div className="beyond-code-showcase-layout">
          {/* Top/Lead Artwork: Sk Shahriar mentoring student engineers in the workshop */}
          <div className="mentoring-artwork-banner">
            <div className="mentoring-artwork-frame">
              <img 
                src={mentoringSceneImg} 
                alt="Hand-painted Studio Ghibli illustration of Sk Shahriar actively mentoring student engineers around a wooden workshop desk with laptop, circuit board, and sketches" 
                className="mentoring-artwork-img"
              />
            </div>
          </div>

          {/* Roles & Activities Grid */}
          <div className="beyond-code-grid">
            {experienceItems.map((item) => (
              <article key={item.id} className="beyond-code-card">
                <div className="beyond-card-header">
                  <div className="beyond-icon-box">
                    {getRoleIcon(item.id)}
                  </div>
                  <div className="beyond-meta">
                    <h3 className="beyond-role-title">{item.role}</h3>
                    <span className="beyond-scope-tag mono-text">{item.scope}</span>
                  </div>
                </div>

                <p className="beyond-role-desc">{item.description}</p>

                <div className="beyond-points-block">
                  <ul className="beyond-points-list">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx}>
                        <span className="bullet-leaf">🍃</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
