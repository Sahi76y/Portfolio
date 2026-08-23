import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AmbientLeaves from './components/AmbientLeaves';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import TechStack from './components/TechStack';
import FeaturedProjects from './components/FeaturedProjects';
import ProjectArchive from './components/ProjectArchive';
import Achievements from './components/Achievements';
import Experience from './components/Experience';
import CurrentlyExploring from './components/CurrentlyExploring';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import './index.css';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="app-layout ghibli-theme">
      {/* Gentle Floating Foliage Particles & Clouds */}
      <AmbientLeaves />

      {/* Hand-drawn Signpost Navigation */}
      <Navbar />

      <main id="main-content">
        {/* Scene 00: Intro / Morning Landscape & Hand-Painted Character */}
        <Hero />

        {/* Scene 01: The World / The Person & Study Desk Notes */}
        <About />

        {/* Scene 02: Where It Started / Academic Foundation & Campus Canvas */}
        <Education />

        {/* Scene 03: The Workshop / Interactive Tools & Technologies */}
        <TechStack />

        {/* Scene 03: Project Journey / Flagship IDSS, CodeGuard AI, Smart Attendance, DrugSculptor */}
        <FeaturedProjects onSelectProject={handleOpenProject} />

        {/* Scene 03.5: The Library / Project Archive */}
        <ProjectArchive onSelectProject={handleOpenProject} />

        {/* Scene 04: The Journey / Mountain Trail Milestones & Hackathons */}
        <Achievements />

        {/* Scene 05: The Person Behind the Code / Mentorship & Beyond Code */}
        <Experience />

        {/* Scene 06: What's Next / Floating Mountain Notes */}
        <CurrentlyExploring />

        {/* Scene 07: Sunset Contact / Let's Build Something */}
        <Contact />
      </main>

      {/* Minimal Illustrated Footer */}
      <Footer />

      {/* Deep-Dive Technical Blueprint Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={handleCloseProject} 
        />
      )}
    </div>
  );
}
