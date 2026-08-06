import React, { useState, useEffect } from 'react';
import { ArrowRight, FileText, TrendingUp } from 'lucide-react';
import nagamaniImg from '../assets/nagamani.jpg';
import './Hero.css';

const Hero = () => {
  const words = [
    "Cognitive Science & Deep AI",
    "Speech Technology & NLP",
    "IoT & Secure Architectures"
  ];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = words[currentWordIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause at end
          timer = setTimeout(() => setIsDeleting(true), 2500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  const handleScrollTo = (targetId) => {
    const target = document.getElementById(targetId);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="eyebrow">FACULTY PORTFOLIO</span>
          <h1 className="hero-title">
            Dr. Nagamani <br />
            <span className="highlight-text">Molakatala</span>
          </h1>
          <p className="hero-role">
            Associate Professor at School of Computer & Information Sciences
          </p>
          <span className="hero-affiliation">University of Hyderabad</span>
          <p className="hero-description">
            Researching the intersection of{" "}
            <span className="typewriter-text">
              {currentText}
              <span className="typewriter-cursor">|</span>
            </span>{" "}
            to build human-like intelligent interfaces, IoT applications, and secure systems.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => handleScrollTo('publications')}>
              <FileText size={18} />
              Publications
            </button>
            <button className="btn-secondary" onClick={() => handleScrollTo('research')}>
              <TrendingUp size={18} />
              Scholarly Output
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle">
            <div className="visual-inner-ring"></div>
            <div className="visual-core">
              <span className="visual-monogram">NM</span>
              <img src={nagamaniImg} className="visual-photo" alt="Dr. Nagamani Molakatala" />
            </div>
            {/* Float tags */}
            <div className="float-tag tag-1">Speech & NLP</div>
            <div className="float-tag tag-2">Cognitive AI</div>
            <div className="float-tag tag-3">IoT & 5G</div>
            <div className="float-tag tag-4">Security</div>
          </div>
        </div>
      </div>

      {/* SVG Wave background animation layer */}
      <div className="hero-waves">
        <svg className="waves" xmlns="http://www.w3.org/2000/svg" viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
          <defs>
            <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
          </defs>
          <g className="parallax">
            <use href="#gentle-wave" x="48" y="0" fill="rgba(46, 140, 140, 0.1)" />
            <use href="#gentle-wave" x="48" y="3" fill="rgba(79, 180, 174, 0.2)" />
            <use href="#gentle-wave" x="48" y="5" fill="rgba(243, 239, 242, 0.3)" />
            <use href="#gentle-wave" x="48" y="7" fill="var(--paper)" />
          </g>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
