import React, { useState, useEffect, useRef } from 'react';
import { Award, BookOpen, Users, ShieldAlert } from 'lucide-react';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <BookOpen className="highlight-icon" />,
      title: "15+ Years",
      desc: "Academic and research experience mentoring M.Tech, Ph.D., and MCA scholars."
    },
    {
      icon: <Award className="highlight-icon animate-gold" />,
      title: "PhD Supervisor",
      desc: "Guiding advanced research in Brain-Computer Interfaces, Telugu Speech recognition, and AI models."
    },
    {
      icon: <Users className="highlight-icon" />,
      title: "IHCI Committee",
      desc: "Technical Program Committee member and Session Chair for Intelligent Human-Computer Interaction (Springer)."
    },
    {
      icon: <ShieldAlert className="highlight-icon" />,
      title: "Security & IoT Labs",
      desc: "Principal investigator researching secure IoT frameworks for smart cities and EV charging grids."
    }
  ];

  const highlightsRef = useRef(null);

  const bioPhrases = [
    "Artificial Intelligence (AI)",
    "Cognitive Science",
    "Speech & Signal Processing"
  ];
  const [bioWordIdx, setBioWordIdx] = useState(0);
  const [bioText, setBioText] = useState('');
  const [bioIsDeleting, setBioIsDeleting] = useState(false);
  const [bioSpeed, setBioSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = bioPhrases[bioWordIdx];

    const handleType = () => {
      if (!bioIsDeleting) {
        setBioText(fullText.substring(0, bioText.length + 1));
        setBioSpeed(100);

        if (bioText === fullText) {
          timer = setTimeout(() => setBioIsDeleting(true), 2500);
          return;
        }
      } else {
        setBioText(fullText.substring(0, bioText.length - 1));
        setBioSpeed(50);

        if (bioText === '') {
          setBioIsDeleting(false);
          setBioWordIdx((prev) => (prev + 1) % bioPhrases.length);
        }
      }

      timer = setTimeout(handleType, bioSpeed);
    };

    timer = setTimeout(handleType, bioSpeed);
    return () => clearTimeout(timer);
  }, [bioText, bioIsDeleting, bioWordIdx]);

  useEffect(() => {
    const container = highlightsRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      const cardWidth = container.querySelector('.highlight-card')?.offsetWidth || 320;
      const gap = 24; // 1.5rem gap
      const scrollAmount = cardWidth + gap;

      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 3000); // 3 seconds time lapse

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="about-section section-alt">
      <div className="container about-grid">
        <div className="about-bio-container">
          <span className="eyebrow">BIOGRAPHY</span>
          <h2 className="section-title">Academic Profile & Focus</h2>
          
          <div className="bio-text">
            <p>
              Dr. Nagamani Molakatala serves as an <strong>Associate Professor</strong> within the prestigious <strong>School of Computer and Information Sciences (SCIS)</strong> at the <strong>University of Hyderabad</strong>, India. Throughout her career, she has dedicated herself to academic excellence, innovative research, and student mentorship.
            </p>
            <p>
              Her primary research interests lie at the convergence of{' '}
              <span className="about-typewriter-container">
                <strong className="about-typewriter-text">
                  {bioText}
                </strong>
                <span className="about-cursor">|</span>
              </span>
              . She has conducted significant work on Improving Telugu language automatic speech recognition (ASR) system accuracy through pronunciation variant and substitutional error analysis, as well as applying machine learning to solve real-world problems.
            </p>
            <p className="pull-quote">
              "By integrating cognitive systems with deep AI models, we can move from simple pattern perception to active, human-like reasoning."
            </p>
            <p>
              Beyond core speech and AI research, Dr. Nagamani is actively involved in studying <strong>IoT and 5G smart integrations</strong> and developing predictive systems for critical systems, including secure infrastructure for smart cities, fuel adulteration detection, and bullion trade fraud mitigation.
            </p>
          </div>

          <div className="highlights-grid" ref={highlightsRef}>
            {highlights.map((h, i) => (
              <div key={i} className="highlight-card">
                <div className="card-header">
                  {h.icon}
                  <h3 className="card-title">{h.title}</h3>
                </div>
                <p className="card-desc">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-panel-container">
          <div className="memberships-panel">
            <h3 className="panel-title">Professional Affiliations</h3>
            <p className="panel-subtitle">MEMBERSHIPS & SERVICE</p>
            
            <ul className="members-list">
              <li>
                <span className="bullet"></span>
                <div>
                  <strong>Computer Society of India (CSI)</strong>
                  <span className="member-role">Life Member</span>
                </div>
              </li>
              <li>
                <span className="bullet"></span>
                <div>
                  <strong>IEEE Computer Society</strong>
                  <span className="member-role">Professional Member</span>
                </div>
              </li>
              <li>
                <span className="bullet bg-teal"></span>
                <div>
                  <strong>IHCI Conference Reviewer</strong>
                  <span className="member-role">Reviewer and session chair for Human-Computer Interaction journals</span>
                </div>
              </li>
              <li>
                <span className="bullet bg-teal"></span>
                <div>
                  <strong>Board of Studies Member</strong>
                  <span className="member-role">Contributing to curriculum design at regional universities</span>
                </div>
              </li>
              <li>
                <span className="bullet bg-maroon"></span>
                <div>
                  <strong>IAENG Professional Member</strong>
                  <span className="member-role">International Association of Engineers</span>
                </div>
              </li>
            </ul>

            <div className="panel-decor">
              <span className="decor-mono">SCIS • UOH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
