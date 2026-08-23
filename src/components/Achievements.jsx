import React from 'react';
import { achievements } from '../data/achievements';
import { MapPin, Trophy, Flag, Mountain } from 'lucide-react';
import './Achievements.css';

export default function Achievements() {
  return (
    <section className="section-wrapper border-b-subtle ghibli-mountain-journey-section" id="achievements">
      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet"></span>
            <span>SCENE 05 // THE JOURNEY</span>
          </div>
          <h2 className="scene-title">Milestones on the mountain trail</h2>
          <p className="scene-subtitle">
            A hand-drawn expedition path tracing competitive hackathons, algorithm sprints, and engineering challenges.
          </p>
        </div>

        {/* Illustrated Mountain Path Trail */}
        <div className="mountain-trail-container">
          {/* Continuous Hand-Drawn Guide Line */}
          <div className="trail-guide-line"></div>

          <div className="trail-milestones-track">
            {achievements.map((item, idx) => {
              const isRankPodium = item.highlight;

              return (
                <div 
                  key={item.id} 
                  className={`trail-milestone-stop ${isRankPodium ? 'podium-stop' : ''}`}
                >
                  {/* Trail Post Marker / Flag */}
                  <div className="milestone-marker-col">
                    <div className={`trail-sign-pin ${isRankPodium ? 'trophy-pin' : ''}`}>
                      {isRankPodium ? <Trophy size={17} /> : <Flag size={16} />}
                    </div>
                    <span className="trail-step-label mono-text">STOP 0{idx + 1}</span>
                  </div>

                  {/* Milestone Wooden Plaque Card */}
                  <div className="milestone-plaque-card">
                    <div className="plaque-top-meta">
                      <span className={`result-ribbon-stamp mono-text ${isRankPodium ? 'gold-stamp' : ''}`}>
                        {item.result}
                      </span>
                      <span className="plaque-event-type mono-text">{item.type}</span>
                    </div>

                    <h3 className="plaque-event-name">{item.event}</h3>
                    <div className="plaque-location-row">
                      <MapPin size={13} className="loc-pin" />
                      <span className="plaque-institution-name">{item.institution}</span>
                    </div>

                    <p className="plaque-story-note">{item.note}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Trail End Signpost */}
          <div className="trail-summit-signpost">
            <Mountain size={18} className="summit-icon" />
            <span className="handwritten summit-motto">
              "The ascent continues — every summit is the base for the next peak."
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
