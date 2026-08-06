import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';
import './Timeline.css';

const Timeline = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const timelineData = [
    {
      year: "Present",
      icon: <Briefcase className="timeline-icon" size={18} />,
      title: "Associate Professor",
      subtitle: "School of Computer & Information Sciences, UoH",
      desc: "Delivering core post-graduate courses in Software Engineering, Neural Networks, and Speech Technology. Mentoring Ph.D. scholars and leading the cognitive computing research group."
    },
    {
      year: "2024 - 2025",
      icon: <Award className="timeline-icon text-gold" size={18} />,
      title: "IHCI Session Chair & Committee",
      subtitle: "Intelligent Human-Computer Interaction Conference",
      desc: "Co-organized sessions on AI and Signal Processing, evaluating state-of-the-art developments in Speech recognition and Human-Computer interfaces."
    },
    {
      year: "2020 - 2022",
      icon: <GraduationCap className="timeline-icon" size={18} />,
      title: "M.Tech Project Supervision",
      subtitle: "UoH Academic Supervisor",
      desc: "Supervised high-impact engineering projects, notably the 'Design of software modules for S-cube smarteye' using computer vision and embedded logic libraries."
    },
    {
      year: "2012 - 2015",
      icon: <GraduationCap className="timeline-icon" size={18} />,
      title: "Telugu ASR Lexical Research",
      subtitle: "Primary Investigator",
      desc: "Conducted research on substitutional error analysis and Telugu pronunciation variants, leading to significant accuracy improvements in automatic speech recognition systems."
    }
  ];

  const containerRef = useRef(null);
  const [activeLineHeight, setActiveLineHeight] = useState(0);

  // Auto-cycle active card every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % timelineData.length);
    }, 3000); // 3 seconds interval

    return () => clearInterval(interval);
  }, [timelineData.length]);

  // Dynamically measure active dot position relative to container
  useEffect(() => {
    const updateLineHeight = () => {
      const container = containerRef.current;
      if (!container) return;

      const activeDot = container.querySelector('.active-item .timeline-dot');
      if (activeDot) {
        const containerRect = container.getBoundingClientRect();
        const dotRect = activeDot.getBoundingClientRect();
        
        // Stops exactly at the center of the active dot
        const relativeTop = dotRect.top - containerRect.top + (dotRect.height / 2);
        setActiveLineHeight(relativeTop);
      }
    };

    const timer = setTimeout(updateLineHeight, 60);

    window.addEventListener('resize', updateLineHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateLineHeight);
    };
  }, [activeIdx]);

  return (
    <section id="teaching" className="timeline-section">
      <div className="container">
        <span className="eyebrow">CHRONOLOGICAL JOURNEY</span>
        <h2 className="section-title">Teaching & Projects</h2>
        <p className="section-desc">
          A history of academic leadership, conference operations, and postgraduate project supervisions. Click cards to flip and explore.
        </p>

        <div className="timeline-container" ref={containerRef}>
          {/* Static gray background vertical line */}
          <div className="timeline-line"></div>
          
          {/* Active colored vertical line progression */}
          <div 
            className="timeline-line-active" 
            style={{ height: `${activeLineHeight}px` }}
          ></div>
          
          {timelineData.map((item, idx) => {
            const isCurrent = idx === activeIdx;
            const isPassed = idx <= activeIdx;
            
            if (!isPassed) return null; // HIDE FUTURE CARDS & NODES
            
            return (
              <div 
                key={idx} 
                className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'} ${isCurrent ? 'active-item' : 'inactive-item'}`}
                onClick={() => setActiveIdx(idx)}
              >
                <div className="timeline-dot-wrapper">
                  <div className={`timeline-dot ${isCurrent ? 'current' : 'passed'}`}>
                    {isCurrent && <div className="timeline-dot-pulse"></div>}
                  </div>
                </div>
                
                {/* 3D Flipping Card Wrapper */}
                <div className={`timeline-card-container ${isCurrent ? 'flipped' : ''}`}>
                  <div className="timeline-card-inner">
                    
                    {/* CARD FRONT: Title & Year Overview */}
                    <div className="timeline-card-front">
                      <div className="timeline-header">
                        <span className="timeline-year">{item.year}</span>
                        {item.icon}
                      </div>
                      <h3 className="timeline-card-title">{item.title}</h3>
                      <div className="flip-hint">
                        <span>Details ➜</span>
                      </div>
                    </div>
                    
                    {/* CARD BACK: Detailed Bio & Institutions */}
                    <div className="timeline-card-back">
                      <div className="timeline-header">
                        <span className="timeline-year">{item.year}</span>
                        {item.icon}
                      </div>
                      <h3 className="timeline-card-title-back">{item.title}</h3>
                      <h4 className="timeline-card-subtitle">{item.subtitle}</h4>
                      <p className="timeline-card-desc">{item.desc}</p>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
