import React from 'react';
import { workPhilosophy } from '../data/experience';
import './WorkPhilosophy.css';

export default function WorkPhilosophy() {
  return (
    <section className="section-wrapper border-b-subtle philosophy-section">
      <div className="container">
        {/* Header */}
        <div className="editorial-header">
          <div className="eyebrow-line">
            <span>ENGINEERING PRINCIPLES</span>
            <div className="line"></div>
          </div>
          <h2 className="section-title">How I like to work</h2>
          <p className="section-subtitle">
            A practical, no-nonsense engineering methodology focused on functional software and rapid technical feedback loops.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="philosophy-grid">
          {workPhilosophy.map((item) => (
            <div key={item.step} className="philosophy-card">
              <div className="philosophy-step-num mono-text">{item.step}</div>
              <h3 className="philosophy-card-title">{item.title}</h3>
              <p className="philosophy-card-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
