import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-top-row">
          <div className="footer-brand">
            <span className="footer-name">Sk Shahriar</span>
            <span className="footer-sub mono-text">Computer Science & Engineering</span>
          </div>

          <div className="footer-links">
            <a href="https://github.com/Sahi76y" target="_blank" rel="noopener noreferrer" className="footer-link">
              GitHub
            </a>
            <span className="footer-sep">•</span>
            <a href="https://linkedin.com/in/sk-shahriar-s66" target="_blank" rel="noopener noreferrer" className="footer-link">
              LinkedIn
            </a>
            <span className="footer-sep">•</span>
            <a href="mailto:skshahriar66@gmail.com" className="footer-link">
              Email
            </a>
          </div>
        </div>

        <div className="footer-bottom-row">
          <span className="footer-copy mono-text">© 2026 Sk Shahriar</span>
          <span className="footer-tagline">Built with curiosity and code.</span>
        </div>
      </div>
    </footer>
  );
}
