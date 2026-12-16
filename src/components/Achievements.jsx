import React from 'react';
import { motion } from 'framer-motion';
import './Achievements.css';

const achievementsData = [
  {
    icon: '🥈',
    tag: '2026',
    title: 'Spectra 2026 - 2nd Position',
    description: 'Got 2nd Position in Spectra 2026: An inter school competition.'
  },
  {
    icon: '🥈',
    tag: '2025',
    title: 'One India Runner Up 2025',
    description: 'Won 1st runner-up prize in One India 2025.'
  },
  {
    icon: '🏆',
    tag: 'Hackathons',
    title: 'Hackathon Participant',
    description: 'Participated in multiple coding hackathons, developing solutions under time constraints.'
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <h2 className="section-title">Achievements</h2>

        <div className="achievements-grid">
          {achievementsData.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="achievement-card"
            >
              <div className="achievement-header">
                <div className="achievement-icon-badge" aria-hidden="true">
                  {item.icon}
                </div>
                <span className="achievement-tag">{item.tag}</span>
              </div>

              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-description">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
