import React, { useEffect, useState } from 'react';
import './SplashScreen.css';

const SplashScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Progress bar animation over 2.5 seconds
    const intervalTime = 25; // 25ms intervals
    const totalSteps = 2500 / intervalTime; // 2.5s total time
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progressValue = Math.min((currentStep / totalSteps) * 100, 100);
      setProgress(progressValue);

      if (currentStep >= totalSteps) {
        clearInterval(timer);
        // Start fading out after progress reaches 100% (2.5s)
        setTimeout(() => {
          setFadeOut(true);
          // Completely unmount after fade animation completes (3s total)
          setTimeout(() => {
            setShouldRender(false);
            if (onComplete) onComplete();
          }, 800); // match CSS fade-out transition
        }, 100);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (!shouldRender) return null;

  return (
    <div className={`splash-overlay ${fadeOut ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <div className="splash-monogram">
          <span className="monogram-letter">N</span>
          <span className="monogram-letter offset">M</span>
        </div>
        
        <h1 className="splash-title">DR. NAGAMANI MOLAKATALA</h1>
        <p className="splash-subtitle">Associate Professor</p>
        <span className="splash-institution">School of Computer and Information Sciences • University of Hyderabad</span>
        
        <div className="splash-progress-container">
          <div className="splash-progress-bar" style={{ width: `${progress}%` }}></div>
          <span className="splash-progress-text">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
