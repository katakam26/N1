import React, { useState, useEffect } from 'react';
import { Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';
import './Timeline.css';

const Timeline = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const timelineData = [
    {
      year: "2012 - 2015",
      icon: <GraduationCap className="timeline-icon" size={18} />,
      title: "ASR Lexical Research",
      subtitle: "Primary Investigator",
      desc: "Conducted research on substitutional error analysis and Telugu pronunciation variants, leading to significant accuracy improvements in automatic speech recognition systems."
    },
    {
      year: "2020 - 2022",
      icon: <GraduationCap className="timeline-icon" size={18} />,
      title: "M.Tech Supervision",
      subtitle: "UoH Academic Supervisor",
      desc: "Supervised high-impact engineering projects, notably the 'Design of software modules for S-cube smarteye' using computer vision and embedded logic libraries."
    },
    {
      year: "2024 - 2025",
      icon: <Award className="timeline-icon text-gold" size={18} />,
      title: "IHCI Session Chair",
      subtitle: "Intelligent Human-Computer Interaction",
      desc: "Co-organized sessions on AI and Signal Processing, evaluating state-of-the-art developments in Speech recognition and Human-Computer interfaces."
    },
    {
      year: "Present",
      icon: <Briefcase className="timeline-icon" size={18} />,
      title: "Associate Professor",
      subtitle: "School of SCIS, UoH",
      desc: "Delivering core post-graduate courses in Software Engineering, Neural Networks, and Speech Technology. Mentoring Ph.D. scholars and leading cognitive research."
    }
  ];

  // Auto-cycle active card every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % timelineData.length);
    }, 3000); // 3 seconds interval

    return () => clearInterval(interval);
  }, [timelineData.length]);

  // SVG Node coordinates (x values are spaced horizontally)
  const nodePositions = [
    { x: 100, y: 50 },
    { x: 300, y: 50 },
    { x: 500, y: 50 },
    { x: 700, y: 50 }
  ];

  const activePoints = nodePositions.slice(0, activeIdx + 1);
  const activePathD = activePoints.length > 1
    ? activePoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ')
    : '';

  const fullPathD = nodePositions.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');

  return (
    <section id="teaching" className="timeline-section section-alt">
      <div className="container">
        <span className="eyebrow">CHRONOLOGICAL JOURNEY</span>
        <h2 className="section-title">Teaching & Projects</h2>
        <p className="section-desc">
          Explore Dr. Nagamani's academic milestones, spanning early research in Telugu Automatic Speech Recognition (ASR), post-graduate project supervisions, international conference operations at IHCI, and her current role teaching and leading cognitive systems research at UoH.
        </p>

        <div className="journey-layout">
          {/* SVG Progression Track */}
          <div className="journey-track-container">
            <svg viewBox="0 0 800 100" className="journey-svg">
              {/* Background Path (Muted) */}
              <path 
                d={fullPathD} 
                fill="none" 
                stroke="var(--line)" 
                strokeWidth="3" 
                strokeOpacity="0.4"
                strokeLinecap="round"
              />

              {/* Foreground Path (Active) */}
              {activePathD && (
                <path 
                  d={activePathD} 
                  fill="none" 
                  stroke="var(--signal)" 
                  strokeWidth="5" 
                  strokeLinecap="round"
                  className="journey-line-active"
                />
              )}

              {/* Vertical Guide Lines */}
              {nodePositions.map((pt, idx) => {
                const isPassed = idx <= activeIdx;
                if (!isPassed) return null;
                return (
                  <line 
                    key={idx}
                    x1={pt.x} y1={pt.y} x2={pt.x} y2="80" 
                    stroke="var(--ink-soft)" 
                    strokeDasharray="3,3" 
                    strokeOpacity="0.45" 
                  />
                );
              })}

              {/* Node Year Labels */}
              {nodePositions.map((pt, idx) => {
                const isPassed = idx <= activeIdx;
                if (!isPassed) return null;
                return (
                  <text 
                    key={idx}
                    x={pt.x} 
                    y="95" 
                    className="journey-node-year active-node-year" 
                    textAnchor="middle"
                  >
                    {timelineData[idx].year}
                  </text>
                );
              })}

              {/* Active Node Pulse Ring */}
              <circle 
                cx={nodePositions[activeIdx].x} 
                cy={nodePositions[activeIdx].y} 
                r="14" 
                className="journey-active-glow" 
              />

              {/* Node Points */}
              {nodePositions.map((pt, idx) => {
                const isCurrent = idx === activeIdx;
                const isPassed = idx <= activeIdx;
                if (!isPassed) return null;
                return (
                  <circle 
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r={isCurrent ? "8" : "6"}
                    className={`journey-dot ${isCurrent ? 'active' : 'passed'}`}
                    onClick={() => setActiveIdx(idx)}
                  />
                );
              })}
            </svg>
          </div>

          {/* Horizontal Row of 3D Flipping Cards */}
          <div className="journey-cards-row">
            {timelineData.map((item, idx) => {
              const isCurrent = idx === activeIdx;
              const isPassed = idx <= activeIdx;

              const cardStyle = {
                visibility: isPassed ? 'visible' : 'hidden',
                opacity: isPassed ? 1 : 0,
                transition: 'opacity 0.4s ease'
              };

              return (
                <div 
                  key={idx} 
                  className={`timeline-card-container ${isCurrent ? 'flipped' : ''}`}
                  style={cardStyle}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div className="timeline-card-inner">
                    
                    {/* CARD FRONT: Overview */}
                    <div className="timeline-card-front">
                      <div className="timeline-header">
                        <span className="timeline-year">{item.year}</span>
                        {item.icon}
                      </div>
                      <h3 className="timeline-card-title">{item.title}</h3>
                      <div className="flip-hint">Details ➜</div>
                    </div>
                    
                    {/* CARD BACK: Detailed Description */}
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
