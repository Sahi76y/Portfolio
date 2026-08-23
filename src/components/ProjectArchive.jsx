import React from 'react';
import { projectArchive } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';
import './ProjectArchive.css';

export default function ProjectArchive({ onSelectProject }) {
  return (
    <section className="section-wrapper border-b-subtle ghibli-archive-library" id="archive">
      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet"></span>
            <span>SCENE 04.5 // THE LIBRARY LOG</span>
          </div>
          <h2 className="scene-title">Other things I've built</h2>
          <p className="scene-subtitle">
            An illustrated library archive of medical segmentation models, computer vision classifiers, recommendation engines, and interactive web systems.
          </p>
        </div>

        {/* Illustrated Library Notebook Entries Grid */}
        <div className="archive-notebook-entries-grid">
          {projectArchive.map((project, idx) => (
            <article 
              key={project.id} 
              className="archive-journal-entry-card"
              onClick={() => onSelectProject && onSelectProject(project)}
            >
              {/* Top Washi Tape & Index */}
              <div className="entry-card-header">
                <span className="entry-index mono-text">ARCHIVE // 0{idx + 1}</span>
                <span className="entry-year mono-text">{project.year}</span>
              </div>

              {/* Title & Domain */}
              <div className="entry-title-wrap">
                <h3 className="entry-project-title">{project.title}</h3>
                <span className="entry-domain-tag mono-text">{project.category}</span>
              </div>

              {/* Description */}
              <p className="entry-project-description">{project.description}</p>

              {/* Tech Stack Pills */}
              <div className="entry-tech-pills-row">
                {project.technologies.map((t) => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>

              {/* Footer Action */}
              <div className="entry-card-footer">
                <span className="handwritten entry-memo">
                  {idx === 0 ? "✎ U-Net feature maps" : 
                   idx === 1 ? "✎ OpenCV frame inference" : 
                   idx === 2 ? "✎ Similarity distance vectors" : 
                   idx === 3 ? "✎ Streamlit career advisor" : 
                   "✎ Orbital SCSS mechanics"}
                </span>
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="entry-source-link"
                  onClick={(e) => e.stopPropagation()}
                  title="View GitHub Repository"
                >
                  <span>Source</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
