import React, { useState, useEffect } from 'react';
import { skillCategories } from '../data/skills';
import {
  Laptop,
  BookOpen,
  Cpu,
  Database,
  Sparkles,
  Layers,
  X,
  ArrowUpRight,
  Sparkle
} from 'lucide-react';
import './TechStack.css';

export default function TechStack() {
  const [activeCategoryKey, setActiveCategoryKey] = useState('Languages');
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [activeObject, setActiveObject] = useState('laptop');

  // Interactive Workshop Objects mapping directly to Ghibli specification
  const workshopObjects = [
    {
      id: 'laptop',
      technology: 'Python',
      categoryKey: 'Languages',
      icon: <Laptop size={26} />,
      detail: 'Core computational logic, deep learning pipelines & REST APIs',
      toolsCount: '5 Languages'
    },
    {
      id: 'notebook',
      technology: 'C / C++',
      categoryKey: 'Languages',
      icon: <BookOpen size={26} />,
      detail: 'Data structures, algorithm complexity & memory management',
      toolsCount: '5 Languages'
    },
    {
      id: 'monitor',
      technology: 'React',
      categoryKey: 'Frontend',
      icon: <Layers size={26} />,
      detail: 'Dynamic web user interfaces, Vite tooling & state flow',
      toolsCount: '4 Technologies'
    },
    {
      id: 'circuit',
      technology: 'IoT',
      categoryKey: 'Tools & DevOps',
      icon: <Cpu size={26} />,
      detail: 'ESP32-CAM, MPU6050 sensors, Git & cloud deployment',
      toolsCount: '5 Tools & DevOps'
    },
    {
      id: 'ai-notebook',
      technology: 'TensorFlow',
      categoryKey: 'AI / ML',
      icon: <Sparkles size={26} />,
      detail: 'Computer vision, PyTorch, OpenCV & predictive models',
      toolsCount: '6 AI / ML Frameworks'
    },
    {
      id: 'database-box',
      technology: 'MongoDB',
      categoryKey: 'Databases',
      icon: <Database size={26} />,
      detail: 'Document & relational schemas, PostgreSQL & Firebase',
      toolsCount: '4 Databases'
    }
  ];

  // Open overlay when clicking any workshop item
  const handleObjectClick = (obj) => {
    setActiveObject(obj.id);
    setActiveCategoryKey(obj.categoryKey);
    setIsOverlayOpen(true);
  };

  // Close overlay on ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOverlayOpen(false);
      }
    };
    if (isOverlayOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOverlayOpen]);

  const activeCategoryData = skillCategories.find(c => c.category === activeCategoryKey) || skillCategories[0];

  return (
    <section className="section-wrapper workshop-environment-section" id="workshop">
      <div className="container">
        {/* Storytelling Scene Header */}
        <div className="scene-header">
          <div className="scene-tag">
            <span className="scene-tag-bullet"></span>
            <span>SCENE 03 // THE WORKSHOP</span>
          </div>
          <h2 className="scene-title">The Workshop</h2>
          <p className="scene-subtitle">
            Technology embedded naturally inside the artisan's workshop. Tap any tool below to inspect the complete stack in the workshop blueprint.
          </p>
        </div>

        {/* Illustrated Interactive Workshop Bench */}
        <div className="workshop-bench-stage">
          <div className="workbench-surface-header">
            <span className="workbench-indicator-tag mono-text">✎ ARTISAN WORKBENCH TOOLS // TAP TO INSPECT</span>
            <button
              className="view-overlay-btn"
              onClick={() => setIsOverlayOpen(true)}
            >
              <span>Open Complete Stack Blueprint</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="workshop-objects-grid">
            {workshopObjects.map((obj) => {
              const isSelected = activeObject === obj.id;
              return (
                <div
                  key={obj.id}
                  className={`workshop-object-card ${isSelected ? 'active-object' : ''}`}
                  onClick={() => handleObjectClick(obj)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleObjectClick(obj)}
                >
                  <div className="object-top-bar">
                    <div className="object-icon-bubble">
                      {obj.icon}
                    </div>
                    <span className="object-pill mono-text">{obj.toolsCount}</span>
                  </div>

                  <div className="object-tech-display">
                    <span className="object-item-label mono-text">{obj.itemName}:</span>
                    <h3 className="object-tech-title">{obj.technology}</h3>
                  </div>

                  <p className="object-note">{obj.detail}</p>

                  <div className="object-tap-cue">
                    <span className="cue-text mono-text">Tap to inspect {obj.categoryKey} →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Complete Categorized Stack View on Page */}
        <div className="workshop-full-stack-parchment">
          <div className="parchment-top-bar">
            <div className="parchment-title-wrap">
              <span className="parchment-section-tag mono-text">THE COMPLETE CRAFT STACK</span>
              <h3 className="parchment-heading">Categorized Technologies & Tools</h3>
            </div>
            <button
              className="btn-paper btn-paper-outline blueprint-modal-trigger"
              onClick={() => setIsOverlayOpen(true)}
            >
              <span>Explore Interactive Blueprint</span>
              <Sparkle size={14} />
            </button>
          </div>

          <div className="parchment-categories-grid">
            {skillCategories.map((cat) => (
              <div
                key={cat.category}
                className={`skill-group-parchment-box ${activeCategoryKey === cat.category ? 'highlighted-group' : ''}`}
                onClick={() => {
                  setActiveCategoryKey(cat.category);
                  setIsOverlayOpen(true);
                }}
              >
                <div className="group-parchment-header">
                  <span className="group-parchment-index mono-text">{cat.index}</span>
                  <h4 className="group-parchment-title">{cat.category}</h4>
                </div>
                <p className="group-parchment-desc">{cat.description}</p>
                <div className="group-pills-wrap">
                  {cat.items.map((tech) => (
                    <span key={tech} className="artisan-tech-badge">
                      <span className="badge-bullet">🍃</span>
                      <span className="badge-title">{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Refined Ghibli Workshop Blueprint Modal Overlay */}
      {isOverlayOpen && (
        <div
          className="workshop-overlay-backdrop"
          onClick={() => setIsOverlayOpen(false)}
        >
          <div
            className="workshop-overlay-parchment"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Overlay Header */}
            <div className="overlay-header">
              <div className="overlay-title-group">
                <span className="mono-text overlay-stamp">WORKSHOP BLUEPRINT // REFINED STACK OVERLAY</span>
                <h3 className="overlay-main-title">Craft Ecosystem & Capabilities</h3>
              </div>
              <button
                className="overlay-close-btn"
                onClick={() => setIsOverlayOpen(false)}
                aria-label="Close Blueprint"
              >
                <X size={20} />
              </button>
            </div>

            {/* Category Navigation Tabs */}
            <div className="overlay-category-tabs">
              {skillCategories.map((cat) => (
                <button
                  key={cat.category}
                  className={`category-tab-btn ${activeCategoryKey === cat.category ? 'active-tab' : ''}`}
                  onClick={() => setActiveCategoryKey(cat.category)}
                >
                  <span className="tab-num mono-text">{cat.index}</span>
                  <span className="tab-name">{cat.category}</span>
                </button>
              ))}
            </div>

            {/* Active Category Deep-Dive Panel */}
            <div className="overlay-active-panel">
              <div className="active-category-header">
                <div>
                  <span className="mono-text active-cat-num">CATEGORY {activeCategoryData.index}</span>
                  <h4 className="active-cat-title">{activeCategoryData.category}</h4>
                  <p className="active-cat-desc">{activeCategoryData.description}</p>
                </div>
                <span className="ghibli-stamp">
                  <span>Verified Stack</span>
                </span>
              </div>

              {/* Technologies Grid in Active Category */}
              <div className="overlay-tech-grid">
                {activeCategoryData.items.map((tech) => (
                  <div key={tech} className="overlay-tech-card">
                    <div className="tech-leaf-icon">🍃</div>
                    <div className="tech-info">
                      <span className="tech-name">{tech}</span>
                      <span className="tech-domain-label mono-text">{activeCategoryData.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overlay Footer Notes */}
            <div className="overlay-footer">
              <span className="handwritten overlay-footer-motto">
                "Clean architecture, algorithmic precision, and practical engineering."
              </span>
              <button
                className="btn-paper btn-paper-primary close-modal-action"
                onClick={() => setIsOverlayOpen(false)}
              >
                <span>Return to Workshop</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
