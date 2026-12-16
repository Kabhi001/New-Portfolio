import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Particles from './components/Particles';
import TerminalBootSequence from './components/TerminalBootSequence';

function App() {
  const [theme, setTheme] = useState('dark');
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Prevent scrolling while booting
  useEffect(() => {
    if (isBooting) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isBooting]);

  return (
    <>
      <AnimatePresence>
        {isBooting && <TerminalBootSequence onComplete={() => setIsBooting(false)} />}
      </AnimatePresence>
      
      <div className="app" style={{ position: 'relative' }}>
        <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <Particles quantity={150} ease={80} color={theme === 'dark' ? '#ffffff' : '#000000'} refresh={theme} />
        </div>
        <Navbar theme={theme} setTheme={setTheme} />
        <main style={{ position: 'relative', zIndex: 1 }}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Achievements />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
