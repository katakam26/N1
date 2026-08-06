import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import NodeGraph from './components/NodeGraph';
import Publications from './components/Publications';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import SidebarNav from './components/SidebarNav';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      {/* Renders main app content immediately for SEO/accessibility, but handles visibility or interactive locking */}
      <div className={`app-content-wrapper ${showSplash ? 'locked' : 'unlocked'}`}>
        <Navbar />
        <SidebarNav />
        <main>
          <Hero />
          <About />
          <NodeGraph />
          <Publications />
          <Timeline />
          <Contact />
        </main>
      </div>
    </>
  );
}

export default App;
