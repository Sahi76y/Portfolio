import React, { useState } from 'react';
import { featuredProjects } from '../data/projects';
import { 
  ArrowUpRight, 
  Activity, 
  ShieldAlert, 
  FileCode, 
  UserCheck, 
  Atom, 
  ChevronRight,
  Palette,
  Terminal as TerminalIcon,
  Play,
  RotateCcw,
  MapPin
} from 'lucide-react';
import './FeaturedProjects.css';

import idssImg from '../assets/images/idss-sketch.jpg';
import codeguardImg from '../assets/images/codeguard-sketch.jpg';
import attendanceImg from '../assets/images/attendance-sketch.jpg';
import drugsculptorImg from '../assets/images/drugsculptor-sketch.jpg';

export default function FeaturedProjects({ onSelectProject }) {
  const [drowsinessSimActive, setDrowsinessSimActive] = useState(false);
  const [viewModes, setViewModes] = useState({
    'idss': 'sketch',
    'codeguard-ai': 'sketch',
    'smart-attendance': 'sketch',
    'drugsculptor': 'sketch'
  });

  const toggleViewMode = (projectId, mode) => {
    setViewModes(prev => ({ ...prev, [projectId]: mode }));
  };

  const getProjectImage = (id) => {
    switch (id) {
      case 'idss': return idssImg;
      case 'codeguard-ai': return codeguardImg;
      case 'smart-attendance': return attendanceImg;
      case 'drugsculptor': return drugsculptorImg;
      default: return idssImg;
    }
  };

  // Render bespoke interactive telemetry panels
  const renderProjectTelemetry = (project) => {
    switch (project.id) {
      case 'idss':
        return (
          <div className="preview-terminal idss-terminal">
            <div className="terminal-header">
              <div className="terminal-title">
                <span className="terminal-dot"></span>
                <span className="mono-text">IDSS_TELEMETRY // ESP32_CABIN_STREAM</span>
              </div>
              <div className="terminal-metrics mono-text">
                <span>FPS: 30.2</span>
                <span>LATENCY: 38ms</span>
              </div>
            </div>

            <div className="idss-preview-body">
              <div className="stream-viewport">
                <div className="stream-crosshairs"></div>
                <div className={`stream-face-box ${drowsinessSimActive ? 'alert' : 'normal'}`}>
                  <div className="landmark-dots">
                    <span className="landmark ocular-l"></span>
                    <span className="landmark ocular-r"></span>
                    <span className="landmark nasal"></span>
                    <span className="landmark oral"></span>
                  </div>
                  <span className="stream-box-label mono-text">
                    {drowsinessSimActive ? 'EAR: 0.16 [FATIGUE ALERT]' : 'EAR: 0.34 [NORMAL ALERT]'}
                  </span>
                </div>
                <div className="stream-overlay-metrics mono-text">
                  <span>HEAD_PITCH: {drowsinessSimActive ? '-14.2°' : '-1.8°'}</span>
                  <span>STATUS: {drowsinessSimActive ? 'DROWSY' : 'FOCUSED'}</span>
                </div>
              </div>

              <div className="telemetry-panel">
                <div className="telemetry-item">
                  <div className="telemetry-lbl mono-text">
                    <Activity size={13} />
                    <span>MPU6050 INERTIAL</span>
                  </div>
                  <span className="telemetry-val mono-text">X: +0.01G | Y: +0.98G | Z: +0.14G</span>
                </div>

                <div className="telemetry-item">
                  <div className="telemetry-lbl mono-text">
                    <ShieldAlert size={13} />
                    <span>EMERGENCY PROTOCOL</span>
                  </div>
                  <span className={`telemetry-val mono-text ${drowsinessSimActive ? 'val-alert' : 'val-ok'}`}>
                    {drowsinessSimActive ? 'BUZZER + SMS DISPATCHED' : 'MONITORING NOMINAL'}
                  </span>
                </div>

                <div className="telemetry-item">
                  <div className="telemetry-lbl mono-text">
                    <MapPin size={13} />
                    <span>GPS TELEMETRY</span>
                  </div>
                  <span className="telemetry-val mono-text">22.5726° N, 88.3639° E [LOCKED]</span>
                </div>

                <button 
                  className={`sim-toggle-btn mono-text ${drowsinessSimActive ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDrowsinessSimActive(!drowsinessSimActive);
                  }}
                >
                  {drowsinessSimActive ? (
                    <>
                      <RotateCcw size={13} />
                      <span>Reset Driver State</span>
                    </>
                  ) : (
                    <>
                      <Play size={13} />
                      <span>Simulate Driver Fatigue Event</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        );

      case 'codeguard-ai':
        return (
          <div className="preview-terminal codeguard-terminal">
            <div className="terminal-header">
              <div className="terminal-title">
                <FileCode size={13} className="terminal-icon" />
                <span className="mono-text">AST_PARSER_HEURISTICS // AUDIT_FEED</span>
              </div>
              <span className="terminal-status mono-text">STATIC_EVAL</span>
            </div>

            <div className="codeguard-body">
              <div className="code-audit-lines mono-text">
                <div className="audit-line line-ok">
                  <span className="line-no">01</span>
                  <span className="line-code"><span className="kw">def</span> <span className="fn">evaluate_syntax_tree</span>(ast_node):</span>
                </div>
                <div className="audit-line line-warn">
                  <span className="line-no">02</span>
                  <span className="line-code">&nbsp;&nbsp;<span className="kw">for</span> item <span className="kw">in</span> ast_node.body:</span>
                  <span className="audit-tag warn">O(N²) Nested Loop</span>
                </div>
                <div className="audit-line line-flag">
                  <span className="line-no">03</span>
                  <span className="line-code">&nbsp;&nbsp;&nbsp;&nbsp;token_dist = calc_entropy(item)</span>
                  <span className="audit-tag flag">Generated-Code Pattern Heuristic</span>
                </div>
                <div className="audit-line line-ok">
                  <span className="line-no">04</span>
                  <span className="line-code">&nbsp;&nbsp;<span className="kw">return</span> generate_diff_summary()</span>
                </div>
              </div>

              <div className="audit-summary-bar mono-text">
                <div className="summary-metric">
                  <span className="k">MAINTAINABILITY:</span>
                  <span className="v">91/100</span>
                </div>
                <div className="summary-metric">
                  <span className="k">CYCLOMATIC:</span>
                  <span className="v">A (2.8)</span>
                </div>
                <div className="summary-metric">
                  <span className="k">HEURISTIC CONF:</span>
                  <span className="v">78% AI-Pattern</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'smart-attendance':
        return (
          <div className="preview-terminal attendance-terminal">
            <div className="terminal-header">
              <div className="terminal-title">
                <UserCheck size={13} className="terminal-icon" />
                <span className="mono-text">BIOMETRIC_RECOGNITION_LOG</span>
              </div>
              <span className="terminal-status mono-text">FEED: ONLINE</span>
            </div>

            <div className="attendance-body">
              <div className="face-scan-box">
                <div className="scan-reticle"></div>
                <div className="scan-details mono-text">
                  <span>ID: STU_4091 (Sk Shahriar)</span>
                  <span>CONF: 98.6%</span>
                  <span>EUCLIDEAN: 0.24</span>
                </div>
              </div>

              <div className="attendance-log-list mono-text">
                <div className="log-row verified">
                  <span className="log-time">09:14:02</span>
                  <span className="log-id">#STU_204</span>
                  <span className="log-status">VERIFIED</span>
                </div>
                <div className="log-row verified">
                  <span className="log-time">09:14:18</span>
                  <span className="log-id">#STU_4091</span>
                  <span className="log-status">VERIFIED</span>
                </div>
                <div className="log-row pending">
                  <span className="log-time">09:14:31</span>
                  <span className="log-id">#SCANNING...</span>
                  <span className="log-status">MATCHING</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'drugsculptor':
        return (
          <div className="preview-terminal drug-terminal">
            <div className="terminal-header">
              <div className="terminal-title">
                <Atom size={13} className="terminal-icon" />
                <span className="mono-text">CHEMINFORMATICS // VIRTUAL_SCREEN</span>
              </div>
              <span className="terminal-status mono-text">RDKit + ML</span>
            </div>

            <div className="drug-body mono-text">
              <div className="smiles-row">
                <span className="smiles-lbl">SMILES:</span>
                <span className="smiles-code">CC1=C(C=C(C=C1)NC(=O)C2=CC=C(C=C2)CN3CCN(CC3)C)NC4=NC=CC(=N4)C5=CN=CC=C5</span>
              </div>

              <div className="drug-props-grid">
                <div className="drug-prop-box">
                  <span className="prop-k">Mol Weight</span>
                  <span className="prop-v">493.6 g/mol</span>
                  <span className="prop-status pass">✓ Lipinski Pass</span>
                </div>
                <div className="drug-prop-box">
                  <span className="prop-k">LogP</span>
                  <span className="prop-v">3.42</span>
                  <span className="prop-status pass">✓ Lipinski Pass</span>
                </div>
                <div className="drug-prop-box">
                  <span className="prop-k">H-Bond Donors</span>
                  <span className="prop-v">2</span>
                  <span className="prop-status pass">✓ Lipinski Pass</span>
                </div>
                <div className="drug-prop-box">
                  <span className="prop-k">Effectiveness Pred</span>
                  <span className="prop-v highlight">0.89 Score</span>
                  <span className="prop-status high">HIGH VIABILITY</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="section-wrapper border-b-subtle ghibli-projects-world" id="projects">
      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet"></span>
            <span>SCENE 04 // PROJECT JOURNEY</span>
          </div>
          <h2 className="scene-title">Inventions & real-world systems</h2>
          <p className="scene-subtitle">
            Major engineered projects brought to life as distinct environments in the animated world. Explore the field sketches or inspect live telemetry.
          </p>
        </div>

        {/* Major Project Scenes */}
        <div className="project-scenes-stack">
          {featuredProjects.map((project) => {
            const currentMode = viewModes[project.id] || 'sketch';
            const isLeadFlagship = project.id === 'idss';

            return (
              <article 
                key={project.id} 
                className={`project-scene-environment ${isLeadFlagship ? 'flagship-lead-scene' : ''}`}
                onClick={() => onSelectProject(project)}
              >
                <div className="scene-content-grid">
                  {/* Left Column: Narrative, Features & Specs */}
                  <div className="scene-narrative-col">
                    <div className="scene-number-line">
                      <span className="scene-num mono-text">SCENE 04.{project.number}</span>
                      <span className="scene-domain-tag mono-text">{project.category}</span>
                    </div>

                    <h3 className="scene-project-heading">
                      {project.title}
                      {project.subtitle && (
                        <span className="scene-subheading-block handwritten">
                          "{project.subtitle}"
                        </span>
                      )}
                    </h3>

                    <p className="scene-project-desc">{project.description}</p>

                    {/* Features Checklist */}
                    <div className="scene-features-block">
                      <span className="features-title mono-text">Key Engineered Capabilities:</span>
                      <ul className="features-checklist">
                        {project.features.map((feature, fIdx) => (
                          <li key={fIdx}>
                            <ChevronRight size={14} className="feature-marker" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="scene-tech-pills-row">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-pill">{tech}</span>
                      ))}
                    </div>

                    {/* View Spec Action Button */}
                    <div className="scene-cta-bar">
                      <button 
                        className="btn-paper btn-paper-outline spec-action-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                      >
                        <span>View Technical Blueprint</span>
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Visual Stage (Field Sketch / Live Telemetry) */}
                  <div className="scene-visual-stage">
                    <div className="visual-toggle-ribbon" onClick={(e) => e.stopPropagation()}>
                      <button 
                        className={`toggle-tab-btn ${currentMode === 'sketch' ? 'active-tab' : ''}`}
                        onClick={() => toggleViewMode(project.id, 'sketch')}
                      >
                        <Palette size={13} />
                        <span>Field Watercolor Sketch</span>
                      </button>
                      <button 
                        className={`toggle-tab-btn ${currentMode === 'telemetry' ? 'active-tab' : ''}`}
                        onClick={() => toggleViewMode(project.id, 'telemetry')}
                      >
                        <TerminalIcon size={13} />
                        <span>Live Telemetry Stream</span>
                      </button>
                    </div>

                    {currentMode === 'sketch' ? (
                      <div className="sketch-canvas-frame">
                        <img 
                          src={getProjectImage(project.id)} 
                          alt={`${project.title} hand-painted Studio Ghibli watercolor artwork`} 
                          className="sketch-artwork-image"
                        />
                      </div>
                    ) : (
                      renderProjectTelemetry(project)
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
