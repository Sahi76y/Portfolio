import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import shahriarPortrait from '../assets/images/shahriar-portrait.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section className="ghibli-hero-world" id="hero">
      {/* Environmental Layer: Morning Sky, Sunbeams, Distant Birds */}
      <div className="hero-sky-atmosphere">
        <div className="morning-sun-glow"></div>
        <div className="sunbeam-ray ray-1"></div>
        <div className="sunbeam-ray ray-2"></div>
        <div className="distant-birds-cluster">
          <span className="distant-bird bird-1">‹</span>
          <span className="distant-bird bird-2">‹</span>
          <span className="distant-bird bird-3">‹</span>
        </div>
      </div>

      <div className="container hero-world-container">
        {/* Left Col: Cinematic Title, Story Headline & Paper Label Actions */}
        <div className="hero-story-narrative">
          {/* Handwritten Protagonist Label */}
          <div className="protagonist-handwritten-label">
            <span className="protagonist-id-stamp mono-text">SK SHAHRIAR</span>
          </div>

          <h1 className="hero-cinema-title">
            I build things that <span className="highlight-nature-brush">solve real problems.</span>
          </h1>

          <p className="hero-support-tagline">
            Computer Science & Engineering · AI/ML · Full-Stack Development
          </p>

          {/* Illustrated Paper Label Buttons */}
          <div className="hero-paper-actions">
            <a href="#projects" className="btn-paper btn-paper-primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={17} />
            </a>
            <a href="#about" className="btn-paper btn-paper-outline">
              <span>Meet Me</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* Right Col: Hand-Painted Illustrated Sk Shahriar Character */}
        <div className="hero-character-stage">
          <div className="character-environment-blend">
            <div className="character-grass-glow"></div>
            <div className="character-figure-wrapper">
              <img 
                src={shahriarPortrait} 
                alt="Illustrated Sk Shahriar with a warm smile in a Studio Ghibli meadow landscape" 
                className="ghibli-character-artwork"
              />
              <div className="character-sunlight-wash"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
