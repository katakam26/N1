import React, { useState, useEffect } from 'react';
import { FileText, HelpCircle, Activity, ShieldCheck } from 'lucide-react';
import './NodeGraph.css';

const NodeGraph = () => {
  const [analyticsData, setAnalyticsData] = useState([]);
  const [syncGlow, setSyncGlow] = useState(false);
  const [hitsCount, setHitsCount] = useState(0);
  const [lastHit, setLastHit] = useState('Not started');
  
  // Analytics selected year state
  const [selectedYear, setSelectedYear] = useState({
    year: 2026,
    count: 10,
    incremental: 2,
    papers: [
      "From perception to action: Integrating cognitive systems with deep AI models for enhanced human-like intelligence",
      "Comparative Predictive Analysis Using QML and ML for Gold Purity Verification"
    ],
    desc: "Continued research scaling in hybrid models combining Quantum Machine Learning (QML) and deep cognitive systems."
  });

  // Fetch initial data
  useEffect(() => {
    fetch('/analytics.json')
      .then(res => res.json())
      .then(data => {
        setAnalyticsData(data);
        // Set default selection to the last item
        if (data.length > 0) {
          const lastItem = data[data.length - 1];
          setSelectedYear(lastItem);
        }
      })
      .catch(err => console.error("Error loading initial analytics data:", err));
  }, []);

  // Periodic server hit every 5 seconds
  useEffect(() => {
    if (analyticsData.length === 0) return;

    const interval = setInterval(() => {
      // Hit local server
      fetch('/analytics.json?t=' + Date.now())
        .then(res => res.json())
        .then(data => {
          // Trigger visual flash/pulse on the graph line
          setSyncGlow(true);
          setTimeout(() => setSyncGlow(false), 800);

          // Update server hit metadata
          setHitsCount(prev => prev + 1);
          const now = new Date();
          setLastHit(now.toLocaleTimeString());

          // Auto-cycle year selection to demonstrate live analytics progression
          setSelectedYear(prev => {
            const currentIndex = data.findIndex(d => d.year === prev.year);
            const nextIndex = (currentIndex + 1) % data.length;
            return data[nextIndex];
          });
        })
        .catch(err => console.error("Error hitting local server:", err));

    }, 5000);

    return () => clearInterval(interval);
  }, [analyticsData]);

  const handleYearClick = (dataPoint) => {
    setSelectedYear({
      year: dataPoint.year,
      count: dataPoint.count,
      incremental: dataPoint.incremental,
      papers: dataPoint.papers,
      desc: dataPoint.desc
    });
  };

  const selectedIndex = analyticsData.findIndex(d => d.year === selectedYear.year);
  const activeDataPoints = selectedIndex !== -1 ? analyticsData.slice(0, selectedIndex + 1) : [];
  const activePathD = activeDataPoints.length > 1
    ? activeDataPoints.map((d, i) => `${i === 0 ? 'M' : 'L'} ${d.x} ${d.y}`).join(' ')
    : '';

  const fullPathD = analyticsData.length > 1
    ? analyticsData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${d.x} ${d.y}`).join(' ')
    : '';

  return (
    <section id="research" className="research-section section-dark">
      <div className="container">
        <span className="eyebrow">RESEARCH METRICS & PROGRESSION</span>
        <h2 className="section-title text-light">Scholarly Output Trajectory</h2>
        <p className="section-desc text-light">
          An interactive analytics timeline tracking Dr. Nagamani's cumulative publication timeline and chronological research output across active years. Click points to inspect.
        </p>

        <div className="graph-layout">
          {/* Main Line Graph Panel */}
          <div className="graph-container">
            {analyticsData.length > 0 ? (
              <svg viewBox="0 0 800 500" className="interactive-svg">
                {/* Horizontal Grid lines */}
                <line x1="60" y1="90" x2="760" y2="90" stroke="var(--ink-soft)" strokeOpacity="0.2" />
                <line x1="60" y1="160" x2="760" y2="160" stroke="var(--ink-soft)" strokeOpacity="0.2" />
                <line x1="60" y1="230" x2="760" y2="230" stroke="var(--ink-soft)" strokeOpacity="0.2" />
                <line x1="60" y1="300" x2="760" y2="300" stroke="var(--ink-soft)" strokeOpacity="0.2" />
                <line x1="60" y1="370" x2="760" y2="370" stroke="var(--ink-soft)" strokeOpacity="0.2" />
                <line x1="60" y1="440" x2="760" y2="440" stroke="var(--line)" strokeWidth="1.5" />

                {/* Y-Axis Labels */}
                <text x="45" y="94" className="chart-axis-label">10</text>
                <text x="45" y="164" className="chart-axis-label">8</text>
                <text x="45" y="234" className="chart-axis-label">6</text>
                <text x="45" y="304" className="chart-axis-label">4</text>
                <text x="45" y="374" className="chart-axis-label">2</text>
                <text x="45" y="444" className="chart-axis-label">0</text>
                <text x="15" y="260" className="chart-y-axis-title" transform="rotate(-90 15 260)">Publications (Cumulative)</text>

                {/* Background Muted Connection Line */}
                {fullPathD && (
                  <path 
                    d={fullPathD} 
                    fill="none" 
                    stroke="var(--ink-soft)" 
                    strokeWidth="2.5" 
                    strokeOpacity="0.25"
                    strokeLinecap="round"
                  />
                )}

                {/* Foreground Active Connection Line (up to selected year) */}
                {activePathD && (
                  <path 
                    d={activePathD} 
                    fill="none" 
                    stroke={syncGlow ? "var(--brass-bright)" : "var(--node-blue)"} 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    className={`chart-line-path ${syncGlow ? 'pulsing-stroke' : ''}`}
                  />
                )}

                {/* Grid vertical indicators & Year markers */}
                {analyticsData.map((d, i) => {
                  const isPassed = d.year <= selectedYear.year;
                  if (!isPassed) return null; // HIDE FUTURE YEAR MARKERS
                  return (
                    <g key={i}>
                      {/* Vertical dashed year guide line */}
                      <line 
                        x1={d.x} y1={d.y} x2={d.x} y2="440" 
                        stroke="var(--ink-soft)" 
                        strokeDasharray="3,3" 
                        strokeOpacity="0.45" 
                      />
                      {/* Year Label */}
                      <text 
                        x={d.x} 
                        y="465" 
                        className="chart-axis-label year-tag active-tag" 
                        textAnchor="middle"
                      >
                        {d.year}
                      </text>
                    </g>
                  );
                })}

                {/* Active selection glow ring */}
                {selectedYear && analyticsData.length > 0 && (
                  <circle 
                    cx={analyticsData.find(d => d.year === selectedYear.year)?.x || 720} 
                    cy={analyticsData.find(d => d.year === selectedYear.year)?.y || 90} 
                    r="12" 
                    className="chart-active-glow" 
                  />
                )}

                {/* Interactive Data Nodes */}
                {analyticsData.map((d, i) => {
                  const isCurrent = selectedYear.year === d.year;
                  const isPassed = d.year <= selectedYear.year;
                  if (!isPassed) return null; // HIDE FUTURE NODES
                  return (
                    <circle
                      key={i}
                      cx={d.x}
                      cy={d.y}
                      r={isCurrent ? "7" : "5"}
                      className={`chart-dot ${isCurrent ? 'active-dot' : 'passed-dot'}`}
                      onClick={() => handleYearClick(d)}
                    />
                  );
                })}
              </svg>
            ) : (
              <div className="chart-loading">
                <p>Establishing Local Server Connection...</p>
              </div>
            )}
          </div>

          {/* Chronological Year Inspector Card */}
          <div className="graph-inspector">
            <div className="inspector-card">
              <span className="inspector-eyebrow">ANNUAL ANALYTICS</span>
              <h3 className="inspector-title">Year: {selectedYear.year}</h3>
              <p className="inspector-desc">{selectedYear.desc}</p>
              
              <div className="inspector-metrics">
                <div className="metric">
                  <span className="metric-label">Cumulative Output</span>
                  <span className="metric-val">{selectedYear.count} Papers</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Published in {selectedYear.year}</span>
                  <span className="metric-val">+{selectedYear.incremental}</span>
                </div>
              </div>

              <div className="inspector-papers-list">
                <div className="featured-header">
                  <FileText className="featured-icon" size={16} />
                  <span>Mapped Publications:</span>
                </div>
                <ul className="annual-papers">
                  {selectedYear.papers && selectedYear.papers.map((paper, idx) => (
                    <li key={idx} className="annual-paper-item">
                      <span className="bullet-indicator"></span>
                      <p>{paper}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inspector-tip">
                <HelpCircle size={14} className="tip-icon" />
                <span>Tip: Click points on the Scholarly Output Trajectory line graph to trace research progression.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NodeGraph;
