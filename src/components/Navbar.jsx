import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioCtxRef = useRef(null);
  const droneNodesRef = useRef([]);
  const windGainRef = useRef(null);
  const chimeLoopRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['about', 'education', 'workshop', 'projects', 'achievements', 'experience', 'exploring', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 250 && rect.bottom >= 250;
        }
        return false;
      });

      if (current) {
        if (current === 'about' || current === 'education') {
          setActiveSection('about');
        } else if (current === 'workshop' || current === 'projects') {
          setActiveSection('work');
        } else if (current === 'achievements' || current === 'experience' || current === 'exploring') {
          setActiveSection('journey');
        } else {
          setActiveSection(current);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize Web Audio Engine
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContext();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  };

  // 1. Continuous Calm Warm Ambient Ghibli Drone Pad (Gmaj9: G2, D3, G3, B3, D4)
  const startContinuousWarmDrone = (ctx) => {
    const chordFreqs = [98.00, 146.83, 196.00, 246.94, 293.66]; // G2, D3, G3, B3, D4
    const nodes = [];

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.016, ctx.currentTime + 3);

    const masterFilter = ctx.createBiquadFilter();
    masterFilter.type = 'lowpass';
    masterFilter.frequency.setValueAtTime(360, ctx.currentTime);

    masterGain.connect(masterFilter);
    masterFilter.connect(ctx.destination);

    chordFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, ctx.currentTime);

      // Subtle detune for warm acoustic lushness
      osc.detune.setValueAtTime((idx - 2) * 4, ctx.currentTime);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();
      nodes.push(osc);
    });

    nodes.push(masterGain);
    droneNodesRef.current = nodes;
  };

  // 2. Continuous Organic Wind Breeze (Calm, Soft & Rustling)
  const startContinuousBreeze = (ctx) => {
    try {
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.03;
        b6 = white * 0.115926;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(280, ctx.currentTime);
      filter.Q.setValueAtTime(1.0, ctx.currentTime);

      // Slow breathing LFO
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.06, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(120, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.018, ctx.currentTime + 2.5);
      windGainRef.current = gain;

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      whiteNoise.start();
    } catch {}
  };

  // 3. Play Soft, Calming Ghibli Chime Notes
  const playCalmChimeNote = (ctx, freq, startTime, duration = 3.5, volume = 0.022) => {
    try {
      const now = startTime;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(volume * 0.3, now + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.00001, now + duration);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 2.8, now);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(filter);
      filter.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.1);
      osc2.stop(now + duration + 0.1);
    } catch {}
  };

  // 4. Continuous, Peaceful Arpeggio Cycles
  const scheduleContinuousMelody = (ctx) => {
    const calmPhrases = [
      [392.00, 493.88, 587.33, 659.25], // G4, B4, D5, E5
      [587.33, 493.88, 440.00, 392.00], // D5, B4, A4, G4
      [329.63, 392.00, 493.88, 587.33], // E4, G4, B4, D5
      [440.00, 587.33, 659.25, 783.99], // A4, D5, E5, G5
    ];

    let phraseIdx = 0;

    const playNext = () => {
      if (ctx.state !== 'running') return;
      const phrase = calmPhrases[phraseIdx % calmPhrases.length];
      phraseIdx++;

      const start = ctx.currentTime + 0.1;
      const noteDelay = 0.55;

      phrase.forEach((note, i) => {
        playCalmChimeNote(ctx, note, start + i * noteDelay, 3.8, 0.022);
      });
    };

    playNext();
    chimeLoopRef.current = setInterval(playNext, 4500);
  };

  const toggleSound = () => {
    if (!soundEnabled) {
      const ctx = initAudio();
      setSoundEnabled(true);
      startContinuousWarmDrone(ctx);
      startContinuousBreeze(ctx);
      scheduleContinuousMelody(ctx);
    } else {
      setSoundEnabled(false);
      if (chimeLoopRef.current) {
        clearInterval(chimeLoopRef.current);
      }
      if (windGainRef.current && audioCtxRef.current) {
        try {
          windGainRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.5);
        } catch {}
      }
      if (droneNodesRef.current) {
        droneNodesRef.current.forEach((node) => {
          try {
            if (node.stop) node.stop();
            if (node.gain) node.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.5);
          } catch {}
        });
        droneNodesRef.current = [];
      }
    }
  };

  useEffect(() => {
    return () => {
      if (chimeLoopRef.current) {
        clearInterval(chimeLoopRef.current);
      }
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {}
      }
    };
  }, []);

  const navItems = [
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'WORK', href: '#projects', id: 'work' },
    { label: 'JOURNEY', href: '#achievements', id: 'journey' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`ghibli-signpost-nav ${scrolled ? 'scrolled-sign' : ''}`}>
      <div className="nav-wood-plaque">
        {/* Left: Handcrafted Name Signboard */}
        <a href="#hero" className="nav-wood-brand" aria-label="Saksploit Home">
          <img src="/image.png" alt="Saksploit" className="brand-logo-img" />
          <span className="brand-sign-title">SK SHAHRIAR</span>
        </a>

        {/* Center: Hand-drawn Signboard Navigation */}
        <nav className="desktop-signboard-nav" aria-label="Main Navigation">
          <ul className="signboard-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`signboard-link ${activeSection === item.id ? 'active-sign' : ''}`}
                >
                  <span className="sign-bullet">·</span>
                  <span className="sign-label">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Ambient Sound Toggle & Mobile Trigger */}
        <div className="nav-controls-right">
          <button
            onClick={toggleSound}
            className={`ambient-audio-btn ${soundEnabled ? 'sound-on' : ''}`}
            title={soundEnabled ? "Mute Ambient Atmosphere" : "Play Continuous Calm Ghibli Atmosphere"}
            aria-label={soundEnabled ? "Mute ambient audio" : "Play ambient audio"}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="audio-label handwritten">
              {soundEnabled ? "Atmosphere On" : "Calm Music"}
            </span>
          </button>

          <button
            className="mobile-sign-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Parchment Menu Drawer Backdrop & Content */}
      {mobileMenuOpen && (
        <>
          <div 
            className="mobile-parchment-backdrop" 
            onClick={() => setMobileMenuOpen(false)} 
            aria-hidden="true"
          />
          <div className="mobile-parchment-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
            <div className="parchment-header">
              <span className="handwritten parchment-title">✎ Field Journal Nav</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="parchment-close"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <ul className="mobile-parchment-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`mobile-parchment-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="parchment-index mono-text">0{navItems.indexOf(item) + 1}</span>
                    <span className="parchment-name">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-parchment-footer">
              <span className="handwritten">"Turning curiosity into working code"</span>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
