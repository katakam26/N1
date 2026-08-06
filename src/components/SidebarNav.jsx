import React, { useState, useEffect } from 'react';
import { Menu, X, Home, User, TrendingUp, FileText, Calendar, Mail } from 'lucide-react';
import './SidebarNav.css';

const SidebarNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={18} /> },
    { id: 'about', label: 'About Me', icon: <User size={18} /> },
    { id: 'research', label: 'Scholarly Output', icon: <TrendingUp size={18} /> },
    { id: 'publications', label: 'Publications', icon: <FileText size={18} /> },
    { id: 'teaching', label: 'Teaching & Projects', icon: <Calendar size={18} /> },
    { id: 'contact', label: 'Contact Info', icon: <Mail size={18} /> }
  ];

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // Scroll tracking to update active section link
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset for triggers

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll click handler
  const handleNavClick = (id) => {
    setIsOpen(false);
    const target = document.getElementById(id);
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
    <>
      {/* Floating Hamburger trigger button (3 horizontal lines) */}
      <button 
        className={`sidebar-trigger ${isOpen ? 'active' : ''}`} 
        onClick={toggleSidebar}
        title="Open navigation menu"
        aria-label="Navigation trigger"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Backdrop overlay */}
      {isOpen && <div className="sidebar-backdrop" onClick={toggleSidebar}></div>}

      {/* Slide-out Sidebar Drawer */}
      <div className={`sidebar-drawer ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-eyebrow">PORTFOLIO INDEX</span>
          <h3 className="sidebar-title">Quick Navigation</h3>
        </div>

        <nav className="sidebar-nav-menu">
          {navItems.map((item) => {
            const isCurrent = activeSection === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-nav-link ${isCurrent ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="link-icon">{item.icon}</span>
                <span className="link-label">{item.label}</span>
                {isCurrent && <span className="link-active-bar"></span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="footer-affil">UoH SCIS Academic Portal</span>
        </div>
      </div>
    </>
  );
};

export default SidebarNav;
