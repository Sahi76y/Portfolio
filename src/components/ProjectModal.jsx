import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle, AlertTriangle, BookOpen, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Bar */}
        <div className="modal-top-bar">
          <div className="modal-tag-group">
            <span className="mono-text modal-spec">SYS_SPEC // DETAILS</span>
            <span className="modal-category mono-text">{project.category}</span>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close Project Modal">
            <X size={18} />
          </button>
        </div>

        {/* Modal Body Scroll Area */}
        <div className="modal-body-content">
          {/* Header */}
          <div className="modal-header-section">
            <span className="project-num-badge mono-text">PROJECT {project.number || 'ARCHIVE'}</span>
            <h2 id="modal-title" className="modal-title">{project.title}</h2>
            {project.subtitle && <p className="modal-subtitle mono-text">{project.subtitle}</p>}
            <p className="modal-tagline">{project.tagline || project.description}</p>
          </div>

          {/* Action Links Bar */}
          <div className="modal-action-bar">
            {project.githubUrl ? (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
              >
                <GithubIcon size={16} />
                <span>GitHub Repository</span>
              </a>
            ) : (
              <button className="btn btn-primary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                <GithubIcon size={16} />
                <span>Repository (Private/Local)</span>
              </button>
            )}

            {project.demoUrl ? (
              <a 
                href={project.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline"
              >
                <ExternalLink size={16} />
                <span>Live System Demo</span>
              </a>
            ) : null}
          </div>

          {/* Core Spec Grid */}
          <div className="modal-sections-grid">
            {/* Problem & Solution */}
            {project.problem && (
              <div className="modal-card">
                <div className="card-header">
                  <span className="mono-text card-label">01 // THE PROBLEM</span>
                </div>
                <p className="card-text">{project.problem}</p>
              </div>
            )}

            {project.solution && (
              <div className="modal-card">
                <div className="card-header">
                  <span className="mono-text card-label">02 // ARCHITECTURAL SOLUTION</span>
                </div>
                <p className="card-text">{project.solution}</p>
              </div>
            )}
          </div>

          {/* Key Features */}
          {project.features && project.features.length > 0 && (
            <div className="modal-block">
              <h3 className="block-heading">
                <CheckCircle size={16} className="heading-icon" />
                <span>Key Capabilities & Engineered Features</span>
              </h3>
              <ul className="modal-features-list">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="modal-feature-item">
                    <span className="bullet mono-text">[{String(idx + 1).padStart(2, '0')}]</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Architecture / Workflow */}
          {project.architecture && project.architecture.length > 0 && (
            <div className="modal-block">
              <h3 className="block-heading">
                <Layers size={16} className="heading-icon" />
                <span>System Architecture & Workflow</span>
              </h3>
              <div className="architecture-steps">
                {project.architecture.map((step, idx) => (
                  <div key={idx} className="arch-step-box">
                    <span className="arch-step-index mono-text">STAGE {idx + 1}</span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges & Learnings Grid */}
          <div className="modal-sections-grid">
            {project.challenges && (
              <div className="modal-card challenge-card">
                <div className="card-header">
                  <AlertTriangle size={15} className="warn-icon" />
                  <span className="mono-text card-label">ENGINEERING CHALLENGES</span>
                </div>
                <p className="card-text">{project.challenges}</p>
              </div>
            )}

            {project.learnings && (
              <div className="modal-card learnings-card">
                <div className="card-header">
                  <BookOpen size={15} className="learn-icon" />
                  <span className="mono-text card-label">KEY LEARNINGS & TAKEAWAYS</span>
                </div>
                <p className="card-text">{project.learnings}</p>
              </div>
            )}
          </div>

          {/* Tech Stack Pills */}
          <div className="modal-tech-footer">
            <span className="mono-text footer-label">TECHNOLOGY MATRIX:</span>
            <div className="footer-pills">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
