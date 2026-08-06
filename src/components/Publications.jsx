import React, { useState, useEffect, useRef } from 'react';
import { Search, ExternalLink, Award, FileText, ChevronRight } from 'lucide-react';
import './Publications.css';

const Publications = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const publicationsData = [
    {
      title: "From perception to action: Integrating cognitive systems with deep AI models for enhanced human-like intelligence",
      authors: "MTSVSJ Nagamani Molakatala, et al.",
      venue: "Journal of Information and Optimization Sciences, Taru Publications",
      year: 2026,
      category: "IoT & AI Systems",
      citations: 2,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "Comparative Predictive Analysis Using QML and ML for Gold Purity Verification",
      authors: "MTSVSJ Nagamani Molakatala, et al.",
      venue: "International Conference on Intelligent Human Computer Interaction (IHCI 2025)",
      year: 2026,
      category: "IoT & AI Systems",
      citations: 1,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "Fraudulent Practice Detection in Bullion Trade in Selling of Gold Jewellery Through AI Methods",
      authors: "MTSVSJ Nagamani Molakatala, Vimal Babu Undru, Shalem Raju Tambala",
      venue: "Intelligent Human Computer Interaction (IHCI 2024), Lecture Notes in Computer Science",
      year: 2024,
      category: "IoT & AI Systems",
      citations: 4,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "eGovernance for Citizen Awareness and Corruption Mitigation Frameworks",
      authors: "MTSVSJ Nagamani Molakatala, et al.",
      venue: "Lecture Notes in Computer Science (LNCS)",
      year: 2021,
      category: "Security & Software",
      citations: 8,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "Multilayer tag extraction for Indian music recommendation systems",
      authors: "MTSVSJ Nagamani Molakatala, et al.",
      venue: "International Conference on Intelligent Human Computer Interaction (IHCI 2021)",
      year: 2021,
      category: "Speech & NLP",
      citations: 9,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "Fraudulent Practices in Dispensing Units and Technological Remedies",
      authors: "MTSVSJ Nagamani Molakatala, et al.",
      venue: "Intelligent Human Computer Interaction (IHCI 2020), Springer",
      year: 2020,
      category: "Security & Software",
      citations: 12,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "Detection of fuel adulteration through multivariate analysis using python programming",
      authors: "MTSVSJ Nagamani Molakatala, et al.",
      venue: "IOSR Journal of Computer Engineering (IOSR-JCE)",
      year: 2018,
      category: "Security & Software",
      citations: 18,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "OpenCV libraries for Benzene Image Processing Applications using Python Programming",
      authors: "MTSVSJ Nagamani Molakatala",
      venue: "International Journal of Engineering Research & Technology (IJERT)",
      year: 2015,
      category: "Security & Software",
      citations: 6,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "Pronunciation Variant and Substitutional error analysis for Improving Telugu Language Lexical performance in ASR system Accuracy",
      authors: "MTSVSJ Nagamani Molakatala",
      venue: "International Journal of Computer Applications",
      year: 2013,
      category: "Speech & NLP",
      citations: 15,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    },
    {
      title: "Substitution error analysis for improving the word accuracy in Telugu language automatic speech recognition system",
      authors: "MTSVSJ Nagamani Molakatala",
      venue: "IEEE International Conference on Cognitive Computing",
      year: 2012,
      category: "Speech & NLP",
      citations: 28,
      link: "https://scholar.google.com/citations?user=xboicIYAAAAJ"
    }
  ];

  const categories = ['All', 'Speech & NLP', 'IoT & AI Systems', 'Security & Software'];

  const filteredPublications = publicationsData.filter(pub => {
    const matchesSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pub.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pub.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || pub.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryClass = (category) => {
    switch (category) {
      case 'Speech & NLP': return 'cat-speech';
      case 'IoT & AI Systems': return 'cat-iot';
      case 'Security & Software': return 'cat-security';
      default: return '';
    }
  };

  const gridRef = useRef(null);

  useEffect(() => {
    const container = gridRef.current;
    if (!container || filteredPublications.length <= 1) return;

    const interval = setInterval(() => {
      const cardWidth = container.querySelector('.pub-card')?.offsetWidth || 380;
      const gap = 24; // 1.5rem gap
      const scrollAmount = cardWidth + gap;

      // If we are at the end, scroll back to 0
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 3000); // 3 seconds interval

    return () => clearInterval(interval);
  }, [filteredPublications]);

  return (
    <section id="publications" className="publications-section">
      <div className="container">
        <span className="eyebrow">RESEARCH DISSEMINATION</span>
        <h2 className="section-title">Selected Publications</h2>
        <p className="section-desc">
          Browse academic journals, conference papers, and book chapters. Follow the links to read papers on Google Scholar.
        </p>

        {/* Scholar Stats */}
        <div className="scholar-stats-container">
          <div className="scholar-stat-box">
            <span className="stat-num">140+</span>
            <span className="stat-label">Total Citations</span>
          </div>
          <div className="scholar-stat-box">
            <span className="stat-num">6</span>
            <span className="stat-label">h-index</span>
          </div>
          <div className="scholar-stat-box">
            <span className="stat-num">4</span>
            <span className="stat-label">i10-index</span>
          </div>
          <a href="https://scholar.google.com/citations?user=xboicIYAAAAJ" target="_blank" rel="noopener noreferrer" className="scholar-profile-link">
            <span>Google Scholar Profile</span>
            <ExternalLink size={16} />
          </a>
        </div>

        {/* Filter and Search controls */}
        <div className="publications-controls">
          <div className="categories-filter">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-bar">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search by title, author, venue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Publications Grid */}
        <div className="publications-grid" ref={gridRef}>
          {filteredPublications.length > 0 ? (
            filteredPublications.map((pub, idx) => (
              <div key={idx} className="pub-card">
                <div className="pub-card-header">
                  <span className="pub-year">{pub.year}</span>
                  <span className={`pub-category-badge ${getCategoryClass(pub.category)}`}>
                    {pub.category}
                  </span>
                </div>
                <h3 className="pub-title">{pub.title}</h3>
                <p className="pub-authors">{pub.authors}</p>
                <p className="pub-venue">{pub.venue}</p>
                <div className="pub-card-footer">
                  <span className="pub-citations">
                    <strong>Citations:</strong> {pub.citations}
                  </span>
                  <a href={pub.link} target="_blank" rel="noopener noreferrer" className="pub-read-link">
                    <span>View Citation</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No publications match your search criteria. Please try another query.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Publications;
