import React from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import './Education.css';

export default function Education() {
  return (
    <section className="section-wrapper border-b-subtle ghibli-education-scene" id="education">
      {/* Environmental Sunlight & Drifting Cloud Layer */}
      <div className="education-sky-atmosphere">
        <div className="education-sun-glow"></div>
        <div className="education-sunbeam ray-edu-1"></div>
        <div className="education-sunbeam ray-edu-2"></div>
        <div className="edu-drift-cloud cloud-1"></div>
        <div className="edu-drift-cloud cloud-2"></div>
      </div>

      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet"></span>
            <span>SCENE 02 // WHERE IT STARTED</span>
          </div>
          <h2 className="scene-title">The place where the journey began.</h2>
          <p className="scene-subtitle">
            An academic chapter dedicated to core computer science, engineering curiosity, algorithmic rigor, and hands-on technological exploration.
          </p>
        </div>

        {/* Two-Column Story Layout: Hand-Painted Campus Stage + Field Journal Parchment */}
        <div className="education-story-grid">
          {/* Left Stage: Handcrafted Ghibli Campus Illustration Canvas with Mini Character */}
          <div className="campus-artwork-stage">
            <div className="campus-scene-frame">
              <div className="campus-illustrated-canvas">
                {/* SVG Landscape & Academic Architecture of RKMGEC */}
                <svg 
                  viewBox="0 0 500 420" 
                  className="campus-full-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Hand-painted Studio Ghibli illustration of Ramkrishna Mahato Government Engineering College campus under the morning sun"
                >
                  <defs>
                    {/* Sky Gradient */}
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8CB5B2" />
                      <stop offset="35%" stopColor="#B3D3D0" />
                      <stop offset="65%" stopColor="#E4EBD8" />
                      <stop offset="100%" stopColor="#D9E6C3" />
                    </linearGradient>

                    {/* Sun Glow Gradient */}
                    <radialGradient id="sunGlowGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFF9D2" stopOpacity="1" />
                      <stop offset="40%" stopColor="#F6E6B8" stopOpacity="0.8" />
                      <stop offset="75%" stopColor="#E5C77A" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#E5C77A" stopOpacity="0" />
                    </radialGradient>

                    {/* Mountain Hills Gradients */}
                    <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6C8F73" />
                      <stop offset="100%" stopColor="#55755C" />
                    </linearGradient>
                    <linearGradient id="midHillGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4F7348" />
                      <stop offset="100%" stopColor="#375531" />
                    </linearGradient>

                    {/* College Brick Facade Gradient */}
                    <linearGradient id="brickGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C97554" />
                      <stop offset="60%" stopColor="#B86241" />
                      <stop offset="100%" stopColor="#9C4B2C" />
                    </linearGradient>

                    {/* Terracotta Roof Gradient */}
                    <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#964024" />
                      <stop offset="100%" stopColor="#6F2812" />
                    </linearGradient>

                    {/* Stone Pathway Gradient */}
                    <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D8CCA8" />
                      <stop offset="50%" stopColor="#C4B48A" />
                      <stop offset="100%" stopColor="#AF9C6F" />
                    </linearGradient>

                    {/* Tree Crown Gradients */}
                    <radialGradient id="treeGrad1" cx="40%" cy="35%" r="60%">
                      <stop offset="0%" stopColor="#7E9F56" />
                      <stop offset="55%" stopColor="#4A6F33" />
                      <stop offset="100%" stopColor="#2A481B" />
                    </radialGradient>
                    <radialGradient id="treeGrad2" cx="35%" cy="30%" r="60%">
                      <stop offset="0%" stopColor="#90B268" />
                      <stop offset="60%" stopColor="#557C3C" />
                      <stop offset="100%" stopColor="#2E501D" />
                    </radialGradient>

                    {/* Sunbeam Gradient */}
                    <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* 1. Sky Background */}
                  <rect width="500" height="420" fill="url(#skyGrad)" />

                  {/* 2. Morning Sun & Clouds */}
                  <circle cx="390" cy="70" r="45" fill="url(#sunGlowGrad)" />
                  <circle cx="390" cy="70" r="16" fill="#FFFCE6" />

                  {/* Fluffy Ghibli Clouds */}
                  <g opacity="0.85" className="svg-cloud-group">
                    <path d="M 60 70 Q 75 45 105 50 Q 130 35 155 52 Q 180 50 190 70 Q 195 85 180 92 L 70 92 Q 55 85 60 70 Z" fill="#FFFFFF" />
                    <path d="M 280 85 Q 300 65 325 70 Q 345 55 365 72 Q 385 68 395 85 Q 400 98 385 104 L 290 104 Q 275 98 280 85 Z" fill="#FFFFFF" opacity="0.75" />
                  </g>

                  {/* Flying Birds */}
                  <path d="M 200 60 Q 206 54 212 60 Q 218 54 224 60" stroke="#374B3C" strokeWidth="1.8" fill="none" opacity="0.6" />
                  <path d="M 228 72 Q 233 67 238 72 Q 243 67 248 72" stroke="#374B3C" strokeWidth="1.5" fill="none" opacity="0.5" />
                  <path d="M 185 80 Q 189 76 193 80 Q 197 76 201 80" stroke="#374B3C" strokeWidth="1.4" fill="none" opacity="0.5" />

                  {/* 3. Distant Purulia Hills */}
                  <path d="M 0 190 Q 90 130 200 160 Q 320 120 420 150 Q 470 140 500 165 L 500 240 L 0 240 Z" fill="url(#farHillGrad)" opacity="0.65" />
                  <path d="M 0 205 Q 120 155 240 180 Q 360 145 500 190 L 500 270 L 0 270 Z" fill="url(#midHillGrad)" opacity="0.85" />

                  {/* 4. Campus Grounds & Lawn Base */}
                  <rect x="0" y="220" width="500" height="200" fill="#5A8043" />
                  <path d="M 0 220 Q 150 205 300 225 Q 420 215 500 230 L 500 420 L 0 420 Z" fill="#6A944E" />

                  {/* 5. College Campus Academic Building (RKMGEC) */}
                  <g id="college-building" transform="translate(110, 115)">
                    {/* Building Shadow on Ground */}
                    <rect x="15" y="145" width="250" height="12" fill="rgba(37,42,38,0.2)" rx="6" />

                    {/* Left Wing */}
                    <rect x="25" y="65" width="65" height="85" fill="url(#brickGrad)" stroke="#6F2812" strokeWidth="1.2" />
                    <polygon points="20,65 57,40 95,65" fill="url(#roofGrad)" stroke="#55200E" strokeWidth="1.2" />
                    {/* Left Wing Windows */}
                    <rect x="35" y="75" width="16" height="20" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />
                    <rect x="62" y="75" width="16" height="20" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />
                    <rect x="35" y="105" width="16" height="22" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />
                    <rect x="62" y="105" width="16" height="22" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />

                    {/* Right Wing */}
                    <rect x="190" y="65" width="65" height="85" fill="url(#brickGrad)" stroke="#6F2812" strokeWidth="1.2" />
                    <polygon points="185,65 222,40 260,65" fill="url(#roofGrad)" stroke="#55200E" strokeWidth="1.2" />
                    {/* Right Wing Windows */}
                    <rect x="200" y="75" width="16" height="20" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />
                    <rect x="227" y="75" width="16" height="20" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />
                    <rect x="200" y="105" width="16" height="22" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />
                    <rect x="227" y="105" width="16" height="22" rx="3" fill="#FFF8D6" stroke="#6F2812" strokeWidth="0.9" />

                    {/* Central Grand Academic Block */}
                    <rect x="85" y="45" width="110" height="105" fill="url(#brickGrad)" stroke="#6F2812" strokeWidth="1.5" />
                    <polygon points="80,45 140,15 200,45" fill="url(#roofGrad)" stroke="#55200E" strokeWidth="1.5" />

                    {/* Classical Pillars / Portico */}
                    <rect x="92" y="55" width="96" height="6" fill="#F3EBD8" stroke="#6F2812" strokeWidth="0.8" />
                    <rect x="100" y="61" width="8" height="60" fill="#FAF6EE" stroke="#6F2812" strokeWidth="0.8" />
                    <rect x="120" y="61" width="8" height="60" fill="#FAF6EE" stroke="#6F2812" strokeWidth="0.8" />
                    <rect x="152" y="61" width="8" height="60" fill="#FAF6EE" stroke="#6F2812" strokeWidth="0.8" />
                    <rect x="172" y="61" width="8" height="60" fill="#FAF6EE" stroke="#6F2812" strokeWidth="0.8" />

                    {/* Central Clock Tower */}
                    <rect x="122" y="-12" width="36" height="32" fill="#B86241" stroke="#6F2812" strokeWidth="1.2" />
                    <polygon points="116,-12 140,-36 164,-12" fill="#752B14" stroke="#55200E" strokeWidth="1.2" />
                    {/* Clock Face */}
                    <circle cx="140" cy="4" r="10" fill="#FFFDE8" stroke="#55200E" strokeWidth="1" />
                    <circle cx="140" cy="4" r="1.5" fill="#252A26" />
                    <line x1="140" y1="4" x2="140" y2="-1" stroke="#252A26" strokeWidth="1.2" />
                    <line x1="140" y1="4" x2="144" y2="4" stroke="#252A26" strokeWidth="1" />

                    {/* Main Arched Entrance Doorway */}
                    <path d="M 125 150 L 125 106 Q 140 94 155 106 L 155 150 Z" fill="#42190E" stroke="#250F08" strokeWidth="1.5" />
                    <path d="M 128 150 L 128 108 Q 140 98 152 108 L 152 150 Z" fill="#250F08" opacity="0.6" />

                    {/* College Plaque Sign */}
                    <rect x="105" y="70" width="70" height="12" rx="2" fill="#FFF9E0" stroke="#70381E" strokeWidth="0.8" />
                    <text x="140" y="79" fill="#55200E" fontSize="5.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">RKMGEC · CSE</text>
                  </g>

                  {/* 6. Campus Trees & Foliage */}
                  {/* Left Big Banyan Tree */}
                  <g className="svg-tree-left" transform="translate(10, 160)">
                    <path d="M 45 170 Q 40 100 55 50 Q 75 100 80 170" fill="#5C4028" stroke="#382515" strokeWidth="1.5" />
                    <ellipse cx="60" cy="45" rx="55" ry="50" fill="url(#treeGrad1)" />
                    <ellipse cx="40" cy="30" rx="35" ry="32" fill="url(#treeGrad2)" />
                    <ellipse cx="80" cy="35" rx="38" ry="34" fill="url(#treeGrad1)" opacity="0.9" />
                  </g>

                  {/* Right Campus Trees */}
                  <g className="svg-tree-right" transform="translate(375, 150)">
                    <path d="M 55 180 Q 50 110 65 60 Q 80 110 85 180" fill="#5C4028" stroke="#382515" strokeWidth="1.5" />
                    <ellipse cx="70" cy="55" rx="60" ry="55" fill="url(#treeGrad2)" />
                    <ellipse cx="90" cy="40" rx="42" ry="38" fill="url(#treeGrad1)" />
                    <ellipse cx="45" cy="45" rx="40" ry="36" fill="url(#treeGrad2)" opacity="0.9" />
                  </g>

                  {/* 7. Stone Paved Pathway leading to Entrance */}
                  <polygon points="215,265 285,265 375,420 125,420" fill="url(#pathGrad)" stroke="#8C7A52" strokeWidth="1.2" />
                  {/* Cobblestone Paver Lines */}
                  <path d="M 200 295 L 300 295 M 180 330 L 320 330 M 155 370 L 345 370 M 135 410 L 365 410" stroke="#9E8D62" strokeWidth="1" strokeDasharray="6,4" opacity="0.6" />

                  {/* Campus Flowerbeds along path */}
                  <g fill="#D95C5C">
                    <circle cx="160" cy="320" r="4" /><circle cx="168" cy="318" r="3" fill="#E8B042" /><circle cx="155" cy="325" r="3.5" fill="#E2847A" />
                    <circle cx="340" cy="325" r="4" fill="#E8B042" /><circle cx="348" cy="322" r="3" /><circle cx="335" cy="330" r="3.5" fill="#FFFFFF" />
                  </g>

                  {/* Vintage Campus Street Lamp */}
                  <g transform="translate(170, 275)">
                    <line x1="0" y1="0" x2="0" y2="45" stroke="#252A26" strokeWidth="2" />
                    <polygon points="-5,0 5,0 4,-10 -4,-10" fill="#252A26" />
                    <polygon points="-3,-10 3,-10 0,-14" fill="#252A26" />
                    <circle cx="0" cy="-5" r="3.5" fill="#FFF3AA" />
                  </g>

                  {/* 8. Morning Sunbeams filtering across trees */}
                  <polygon points="390,70 200,420 280,420" fill="url(#beamGrad)" />
                  <polygon points="390,70 60,420 130,420" fill="url(#beamGrad)" opacity="0.6" />
                </svg>

                {/* Subtle Sunlight Wash */}
                <div className="canvas-sunlight-wash"></div>
              </div>

              {/* Tape Plaque on Top Corner */}
              <div className="campus-stamp-tag">
                <span className="mono-text">CAMPUS LOG // PURULIA, WB</span>
              </div>

              {/* Caption Note Below Canvas */}
              <div className="campus-frame-caption">
                <span className="handwritten">
                  🌿 The peaceful engineering campus under the morning sun — where the code journey began.
                </span>
              </div>
            </div>
          </div>

          {/* Right Stage: Handcrafted Academic Journal Plaque */}
          <div className="education-journal-parchment">
            {/* Paper Texture Pin */}
            <div className="parchment-top-pin">
              <span className="pin-head"></span>
            </div>

            {/* Handwritten Section Tag Badge */}
            <div className="journal-chapter-header">
              <div className="chapter-label-wrapper">
                <span className="handwritten chapter-label">WHERE IT STARTED</span>
                <div className="chapter-underline-brush"></div>
              </div>

              {/* Live Status Badge */}
              <div className="edu-status-badge">
                <span className="status-pulse-dot"></span>
                <span className="status-text mono-text">Currently Pursuing</span>
              </div>
            </div>

            {/* Institution Title & Details */}
            <div className="edu-institution-card">
              <div className="institution-icon-box">
                <GraduationCap size={26} className="edu-cap-icon" />
              </div>

              <div className="institution-info-body">
                <h3 className="institution-name">
                  Ramkrishna Mahato Government Engineering College
                </h3>

                <div className="degree-spec-row">
                  <span className="degree-title">B.Tech</span>
                  <span className="bullet-sep">·</span>
                  <span className="degree-branch">Computer Science & Engineering</span>
                </div>

                <div className="institution-location-row">
                  <MapPin size={13} className="edu-map-pin" />
                  <span className="location-name">Purulia, West Bengal, India</span>
                </div>
              </div>
            </div>

            {/* Visual Journey Track: 2023 ───────────── 2027 */}
            <div className="academic-journey-timeline">
              <div className="timeline-header-bar">
                <span className="mono-text timeline-sub-label">ACADEMIC JOURNEY TIMELINE</span>
                <span className="timeline-status-pill">
                  <Clock size={12} />
                  <span>Expected: 2027</span>
                </span>
              </div>

              <div className="timeline-visual-track">
                {/* Start Node: 2023 */}
                <div className="timeline-node node-start">
                  <div className="node-marker start-marker">
                    <CheckCircle2 size={15} />
                  </div>
                  <span className="node-year mono-text">2023</span>
                  <span className="node-caption">Beginning of the Journey</span>
                </div>

                {/* Connecting Illustrated Journey Line */}
                <div className="timeline-connector-bar">
                  <div className="connector-progress-fill"></div>
                  <div className="current-traveler-pin">
                    <span className="traveler-pulse"></span>
                    <span className="traveler-label handwritten">Present</span>
                  </div>
                </div>

                {/* Target Node: 2027 */}
                <div className="timeline-node node-end">
                  <div className="node-marker end-marker">
                    <Sparkles size={15} />
                  </div>
                  <span className="node-year mono-text">2027</span>
                  <span className="node-caption">Expected Completion</span>
                </div>
              </div>
            </div>

            {/* Narrative Story Description */}
            <div className="edu-narrative-box">
              <p className="handwritten edu-narrative-text">
                "Building a strong foundation in computer science while exploring software engineering, artificial intelligence, machine learning, computer vision and real-world technology through projects, competitions and technical activities."
              </p>
            </div>

            {/* Academic Pillars / Key Explorations */}
            <div className="edu-pillars-grid">
              <div className="edu-pillar-item">
                <div className="pillar-dot"></div>
                <span>Data Structures & Algorithmic Foundations</span>
              </div>
              <div className="edu-pillar-item">
                <div className="pillar-dot"></div>
                <span>Artificial Intelligence, ML & Computer Vision</span>
              </div>
              <div className="edu-pillar-item">
                <div className="pillar-dot"></div>
                <span>Competitive Hackathons & Innovation Challenges</span>
              </div>
              <div className="edu-pillar-item">
                <div className="pillar-dot"></div>
                <span>Peer Mentorship & Collaborative Lab Prototyping</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
