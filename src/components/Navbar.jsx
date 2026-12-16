import React, { useState, useEffect, useRef } from 'react';
import { MotionConfig, motion } from "motion/react";
import { AnimatedThemeToggler } from './AnimatedThemeToggler';
import './Navbar.css';

const VARIANTS = {
  top: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      top: ["35%", "50%", "50%"],
    },
    closed: {
      rotate: ["45deg", "0deg", "0deg"],
      top: ["50%", "50%", "35%"],
    },
  },
  middle: {
    open: {
      rotate: ["0deg", "0deg", "-45deg"],
    },
    closed: {
      rotate: ["-45deg", "0deg", "0deg"],
    },
  },
  bottom: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      bottom: ["35%", "50%", "50%"],
      left: "50%",
    },
    closed: {
      rotate: ["45deg", "0deg", "0deg"],
      bottom: ["50%", "50%", "35%"],
      left: "calc(50% + 10px)",
    },
  },
};

const AnimatedHamburgerButton = ({ active, setActive }) => {
  return (
    <MotionConfig
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
    >
      <motion.button
        initial={false}
        animate={active ? "open" : "closed"}
        onClick={() => setActive((pv) => !pv)}
        className="hamburger-btn"
      >
        <motion.span
          variants={VARIANTS.top}
          className="hamburger-line top-line"
          style={{ y: "-50%", left: "50%", x: "-50%", top: "35%" }}
        />
        <motion.span
          variants={VARIANTS.middle}
          className="hamburger-line middle-line"
          style={{ left: "50%", x: "-50%", top: "50%", y: "-50%" }}
        />
        <motion.span
          variants={VARIANTS.bottom}
          className="hamburger-line bottom-line"
          style={{
            x: "-50%",
            y: "50%",
            bottom: "35%",
            left: "calc(50% + 10px)",
          }}
        />
      </motion.button>
    </MotionConfig>
  );
};

const Tab = ({ children, setPosition, href, onClick }) => {
  const ref = useRef(null);

  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref?.current) return;
        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          left: ref.current.offsetLeft,
          width,
          opacity: 1,
        });
      }}
      className="slide-tab"
    >
      <a href={href} onClick={onClick}>{children}</a>
    </li>
  );
};

const Cursor = ({ position }) => {
  return (
    <motion.li
      animate={{
        ...position,
      }}
      className="slide-cursor"
    />
  );
};

const Navbar = ({ theme, setTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="logo">
          Portfolio<span className="text-accent">.</span>
        </a>
        
        <ul 
          className={`nav-links slide-tabs-container ${menuOpen ? 'open' : ''}`}
          onMouseLeave={() => {
            setPosition((pv) => ({
              ...pv,
              opacity: 0,
            }));
          }}
        >
          <Tab setPosition={setPosition} href="#about" onClick={handleLinkClick}>About</Tab>
          <Tab setPosition={setPosition} href="#skills" onClick={handleLinkClick}>Skills</Tab>
          <Tab setPosition={setPosition} href="#projects" onClick={handleLinkClick}>Projects</Tab>
          <Tab setPosition={setPosition} href="#education" onClick={handleLinkClick}>Education</Tab>
          <Tab setPosition={setPosition} href="#achievements" onClick={handleLinkClick}>Achievements</Tab>
          <Tab setPosition={setPosition} href="#certificates" onClick={handleLinkClick}>Certificates</Tab>
          <Tab setPosition={setPosition} href="#contact" onClick={handleLinkClick}>Contact</Tab>
          
          <Cursor position={position} />
        </ul>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <AnimatedThemeToggler theme={theme} onThemeChange={setTheme} />
          <div className="mobile-menu-toggle">
            <AnimatedHamburgerButton active={menuOpen} setActive={setMenuOpen} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
