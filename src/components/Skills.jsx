import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as SimpleIcons from 'simple-icons';
import './Skills.css';

export const skillsData = [
  // Languages
  { name: "C++", icon: "cplusplus", category: "Language" },
  { name: "JavaScript", icon: "javascript", category: "Language" },
  { name: "Python", icon: "python", category: "Language" },
  { name: "Java", icon: "java", category: "Language" },
  { name: "C", icon: "c", category: "Language" },
  { name: "PHP", icon: "php", category: "Language" },
  
  // Frameworks
  { name: "React", icon: "react", category: "Framework" },
  { name: "Node.js", icon: "nodejs", category: "Framework" },
  { name: "HTML5", icon: "html5", category: "Framework" },
  { name: "CSS3", icon: "css3", category: "Framework" },
  { name: "Bootstrap", icon: "bootstrap", category: "Framework" },
  { name: "Tailwind CSS", icon: "tailwindcss", category: "Framework" },
  
  // Tools
  { name: "MongoDB", icon: "mongodb", category: "Tool" },
  { name: "Git", icon: "git", category: "Tool" },
  { name: "GitHub", icon: "github", category: "Tool" },
  { name: "Vercel", icon: "vercel", category: "Tool" },
  { name: "XAMPP", icon: "xampp", category: "Tool", useSimpleIcon: true, simpleIconName: "siXampp" },
  { name: "VS Code", icon: "vscode", category: "Tool" }
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');
  
  const tabs = ['All', 'Language', 'Framework', 'Tool'];
  
  const filteredSkills = activeTab === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-tabs animate-fade-in-up">
          {tabs.map(tab => (
            <button 
              key={tab} 
              className={`skill-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div layout className="skills-grid-new">
          <AnimatePresence>
            {filteredSkills.map((skill) => {
              
              if (skill.useSimpleIcon) {
                const iconData = SimpleIcons[skill.simpleIconName];
                
                return (
                  <motion.div
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="skill-card-new group glass"
                  >
                    <div className="skill-icon-wrapper flex items-center justify-center">
                      {iconData ? (
                        <svg
                          role="img"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-10 h-10 transition-all duration-300"
                          fill={`#${iconData.hex}`}
                        >
                          <title>{iconData.title}</title>
                          <path d={iconData.path} />
                        </svg>
                      ) : (
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                          {skill.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="skill-name">{skill.name}</div>
                  </motion.div>
                );
              }
              
              // Devicons implementation
              const iconUrl = skill.customUrl || `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-original.svg`;
              
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="skill-card-new group glass"
                >
                  <div className="skill-icon-wrapper flex items-center justify-center">
                    <img
                      src={iconUrl}
                      alt={skill.name}
                      className="w-10 h-10 object-contain transition-all duration-300"
                      onError={(e) => {
                        if (!skill.customUrl) {
                          const plainUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-plain.svg`;
                          if (e.target.src !== plainUrl && !e.target.dataset.triedPlain) {
                            e.target.dataset.triedPlain = "true";
                            e.target.src = plainUrl;
                            return;
                          }
                        }
                        e.target.style.display = "none";
                        const fallback = e.target.nextElementSibling;
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                    <div
                      className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-lg hidden-fallback"
                      style={{ display: 'none' }}
                    >
                      {skill.name.substring(0, 2).toUpperCase()}
                    </div>
                  </div>
                  <div className="skill-name">{skill.name}</div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
