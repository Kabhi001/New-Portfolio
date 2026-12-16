import React from 'react';
import { motion } from 'framer-motion';
import './Education.css';

const educationData = [
  {
    institution: 'Lovely Professional University',
    degree: 'Bachelor of Technology - Computer Science and Engineering',
    location: 'Punjab, India',
    period: 'August 2023 - Present',
    score: 'CGPA: 7.26'
  },
  {
    institution: 'D.A.V Public School',
    degree: 'Intermediate',
    location: 'Dhanbad, Jharkhand',
    period: 'April 2021 - March 2022',
    score: 'Percentage: 85%'
  },
  {
    institution: 'Rajkamal Saraswati Vidya Mandir',
    degree: 'Matriculation',
    location: 'Dhanbad, Jharkhand',
    period: 'April 2019 - March 2020',
    score: 'Percentage: 81%'
  }
];

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>

        <div className="education-timeline">
          {educationData.map((item, index) => (
            <motion.article
              key={item.institution}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="education-item"
            >
              <span className="education-dot" aria-hidden="true" />

              <motion.div whileHover={{ y: -4 }} className="education-card">
                <div className="education-top">
                  <div>
                    <h3 className="education-institution">{item.institution}</h3>
                    <p className="education-degree">{item.degree}</p>
                  </div>
                  <span className="education-score">{item.score}</span>
                </div>

                <div className="education-meta">
                  <span className="education-meta-item">
                    <svg
                      className="education-meta-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {item.location}
                  </span>

                  <span className="education-meta-item">
                    <svg
                      className="education-meta-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    {item.period}
                  </span>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
