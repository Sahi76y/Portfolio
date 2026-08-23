import React from 'react';
import { Wind } from 'lucide-react';
import './CurrentlyExploring.css';

export default function CurrentlyExploring() {
  const exploringTopics = [
    { title: "Artificial Intelligence", note: "Multi-agent systems & reasoning pipelines", delay: "0s", dur: "16s", rotate: "-2deg" },
    { title: "Machine Learning", note: "Optimization & robust inference", delay: "3s", dur: "18s", rotate: "3deg" },
    { title: "Computer Vision", note: "Real-time edge streams & spatial embeddings", delay: "6s", dur: "15s", rotate: "-1deg" },
    { title: "Full-Stack Development", note: "Resilient microservices & interactive client state", delay: "2s", dur: "19s", rotate: "2deg" },
    { title: "System Design", note: "Distributed data pipelines & latency trade-offs", delay: "8s", dur: "17s", rotate: "-3deg" },
    { title: "Cloud & DevOps", note: "Container workflows, CI/CD & cloud deployments", delay: "5s", dur: "20s", rotate: "1.5deg" },
    { title: "Web Security", note: "Authentication heuristics & vulnerability mitigation", delay: "1s", dur: "16s", rotate: "-2.5deg" }
  ];

  return (
    <section className="section-wrapper ghibli-whats-next-world" id="exploring">
      {/* Ambient Mountain Sky Overlay */}
      <div className="mountain-sky-ambient">
        <div className="sky-breeze-drift"></div>
      </div>

      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header whats-next-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet" style={{ backgroundColor: 'var(--color-sunlight)' }}></span>
            <span style={{ color: 'var(--color-sunlight)' }}>SCENE 07 // WHAT'S NEXT</span>
          </div>
          <h2 className="scene-title whats-next-title">What's next?</h2>
          <p className="scene-subtitle whats-next-sub">
            Floating handwritten notes carried by the mountain wind — ongoing explorations, deeper systems architecture, and future research frontiers.
          </p>
        </div>

        {/* Floating Handwritten Notes Grid */}
        <div className="floating-notes-stage">
          {exploringTopics.map((topic, idx) => (
            <div 
              key={topic.title} 
              className="floating-parchment-note"
              style={{
                animationDelay: topic.delay,
                animationDuration: topic.dur,
                transform: `rotate(${topic.rotate})`
              }}
            >
              <div className="note-pin-top">
                <span className="pin-head"></span>
              </div>
              <span className="note-horizon-num mono-text">FRONTIER 0{idx + 1}</span>
              <h3 className="note-topic-title handwritten">{topic.title}</h3>
              <p className="note-topic-desc">{topic.note}</p>
            </div>
          ))}
        </div>

        {/* Journey Reflection Banner */}
        <div className="journey-reflection-banner">
          <Wind size={16} className="breeze-icon" />
          <span className="handwritten reflection-text">
            ✦ "Every completed project is simply the foundation for the next discovery."
          </span>
        </div>
      </div>
    </section>
  );
}
