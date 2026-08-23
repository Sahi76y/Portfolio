import React from 'react';
import { Compass, Sparkles } from 'lucide-react';
import workshopDeskImg from '../assets/images/workshop-coffee.jpg';
import './About.css';

export default function About() {
  const corePassions = [
    "Full-Stack Engineering & System Architecture",
    "Artificial Intelligence & Machine Learning",
    "Computer Vision & Edge Sensor Telemetry",
    "Hackathon Rapid Prototyping",
    "Student Mentorship & Collaborative Problem Solving"
  ];

  return (
    <section className="section-wrapper border-b-subtle ghibli-about-scene" id="about">
      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet"></span>
            <span>SCENE 01 // THE PERSON</span>
          </div>
          <h2 className="scene-title">A little about me.</h2>
          <p className="scene-subtitle">
            A student developer's personal journal — bridging software engineering, artificial intelligence, and community building.
          </p>
        </div>

        {/* Two-Column Journal Layout: Hand-painted Desk Illustration + Handwritten Notebook Page */}
        <div className="about-journal-grid">
          {/* Left: Hand-Painted Desk Scene Artwork */}
          <div className="about-artwork-stage">
            <div className="desk-scene-frame">
              <img 
                src={workshopDeskImg} 
                alt="Sk Shahriar at his sunlit wooden desk with open laptop, coffee, edge device, and sketchbooks" 
                className="desk-scene-img"
              />
            </div>
          </div>

          {/* Right: Handwritten Notebook Page with Deckle Edge */}
          <div className="notebook-page-wrapper">
            <div className="notebook-spiral-holes">
              <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>

            <div className="notebook-page-content">
              <div className="notebook-page-header">
                <span className="mono-text note-date">FIELD JOURNAL // ENTRY 01</span>
                <span className="ghibli-stamp">
                  <Sparkles size={12} />
                  <span>Verified Builder</span>
                </span>
              </div>

              {/* Exact Text from Specification */}
              <div className="notebook-handwritten-body">
                <p className="handwritten-paragraph lead">
                  "I'm Sk Shahriar, a Computer Science & Engineering student who enjoys turning ideas into working systems."
                </p>
                <p className="handwritten-paragraph">
                  "My interests sit across full-stack development, artificial intelligence, machine learning, computer vision and real-world problem solving."
                </p>
                <p className="handwritten-paragraph">
                  "I enjoy building things, experimenting with technologies, participating in hackathons and helping other students turn their ideas into working projects."
                </p>
              </div>

              {/* Focus & Passions List inside Notebook */}
              <div className="notebook-passions-section">
                <span className="passions-header mono-text">
                  <Compass size={13} className="passions-icon" />
                  <span>CORE EXPLORATION INTERESTS</span>
                </span>
                <ul className="passions-list">
                  {corePassions.map((passion, idx) => (
                    <li key={idx} className="passion-item">
                      <span className="passion-bullet">🍃</span>
                      <span className="passion-text">{passion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Notebook Footer Memo */}
              <div className="notebook-footer-memo">
                <span className="memo-quote handwritten-accent">
                  "Start with the real problem, build the prototype fast, iterate until it shines."
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
