import React from 'react';
import Lanyard from './Lanyard';
import profileImg from '../assets/profile.jpeg';
import { Cover } from './ui/cover';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in-up">
          <p className="hero-subtitle text-accent">Hi, my name is</p>
          <h1 className="hero-title text-gradient">Abhishek Kumar.</h1>
          <h2 className="hero-title-secondary">Building <Cover>scalable systems</Cover> for the future.</h2>
          <p className="hero-description">
            I'm a passionate web developer focused on creating interactive, digital experiences. 
            Welcome to my personal slice of the internet.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#about" className="btn btn-outline">More About Me</a>
          </div>
        </div>
        <div className="hero-visual">
          <Lanyard position={[0, 0, 16]} gravity={[0, -40, 0]} frontImage={profileImg} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
