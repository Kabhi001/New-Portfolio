import React from 'react';
import { CardSpotlight } from './ui/card-spotlight';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "BidMaster",
      subtitle: "Auction & Bidding Web Application",
      date: "Oct 2025",
      tagline: "Real-time auction platform featuring live bidding and secure multi-role access.",
      bullets: [
        { label: "Live Bidding", text: "Real-time bid streaming via Socket.io with zero page refresh." },
        { label: "Role-Based Auth", text: "Bidder, Seller & Admin access secured with JWT & hashing." },
        { label: "High-Speed APIs", text: "10+ RESTful endpoints backed by indexed MongoDB collections." }
      ],
      tech: ["React.js", "Node.js", "MongoDB", "Socket.io", "JWT", "Vercel"],
      github: "#",
      live: "#"
    },
    {
      title: "AI Tutor",
      subtitle: "Intelligent Learning Assistance Platform",
      date: "May 2025",
      tagline: "Adaptive AI study assistant for on-demand tutoring and interactive learning.",
      bullets: [
        { label: "Conversational AI", text: "Context-aware agent resolving queries and explaining concepts." },
        { label: "Adaptive Support", text: "Personalized study tracks driven by real-time user interaction." },
        { label: "Interactive UI", text: "Responsive interface pairing structured lessons with instant feedback." }
      ],
      tech: ["JavaScript", "Bootstrap", "AI APIs", "HTML5", "CSS3", "REST APIs"],
      github: "#",
      live: "#"
    },
    {
      title: "Path-Finder",
      subtitle: "Shortest Route & Navigation System",
      date: "Apr 2025",
      tagline: "Web navigation engine calculating optimal shortest routes with real-time ETAs.",
      bullets: [
        { label: "Multi-Modal Routing", text: "Calculates fastest paths for driving, cycling, and walking." },
        { label: "Live Mapping", text: "Leaflet.js & OpenStreetMap integration with browser geolocation." },
        { label: "Full Ownership", text: "Built from scratch—from initial UI/UX to cloud deployment." }
      ],
      tech: ["JavaScript", "Tailwind CSS", "Leaflet.js", "OpenStreetMap", "OSRM API"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <CardSpotlight key={index} className="h-full w-full flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center relative z-20 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📁</span>
                    <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {project.date}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="GitHub">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Live Demo">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  </div>
                </div>

                <div className="relative z-20">
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 font-medium mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-neutral-300 mt-3 relative z-20 text-sm leading-relaxed">
                  {project.tagline}
                </p>

                <ul className="mt-3.5 space-y-2 relative z-20 text-xs sm:text-sm">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-neutral-300 leading-snug">
                      <span className="text-blue-400 mt-0.5 shrink-0 select-none text-xs">▹</span>
                      <span>
                        <strong className="text-white font-semibold">{bullet.label}:</strong> {bullet.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-neutral-200 mt-6 relative z-20">
                <p className="text-xs font-semibold mb-2.5 text-white/50 uppercase tracking-wider">Tech Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="text-xs px-2.5 py-1 rounded-md bg-neutral-900/90 border border-neutral-800 text-neutral-300 hover:border-blue-500/40 hover:text-white transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </CardSpotlight>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

