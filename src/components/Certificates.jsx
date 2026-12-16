import React from 'react';
import { motion } from 'framer-motion';
import './Certificates.css';

const certificatesData = [
  {
    issuer: 'CSE Pathshala',
    date: 'Aug 2025',
    title: 'C++ Programming: OOPs And DSA',
    description:
      'Mastered Object-Oriented Programming concepts and Data Structures & Algorithms using C++, including advanced topics like trees, graphs, dynamic programming, and algorithm optimization techniques.',
    link: 'https://drive.google.com/file/d/172fbEhjl5Ldj1fCfKGqZvWjmsbuCU5Qo/view'
  },
  {
    issuer: 'Google',
    date: 'Jul 2025',
    title: 'Introduction to Generative AI',
    description:
      'Explored foundational concepts of Generative AI, including large language models, prompt engineering, and practical applications of AI in modern software development and content creation.',
    link: 'https://drive.google.com/file/d/1VUEyhN0BHiJI0fQ6DBQeiQyu9jiZUWDI/view'
  },
  {
    issuer: 'Swayam (NPTEL)',
    date: 'Apr 2025',
    title: 'Cloud Computing',
    description:
      'Gained comprehensive knowledge of cloud computing architectures, virtualization, distributed systems, and cloud service models (IaaS, PaaS, SaaS) with hands-on experience in cloud platforms.',
    link: 'https://drive.google.com/file/d/1BIerMlZaIYxKFFp7A79ovIuOkRGPb2wu/view'
  },
  {
    issuer: 'freeCodeCamp',
    date: 'Oct 2023',
    title: 'Responsive Web Design',
    description:
      'Built responsive, mobile-first web applications using HTML5, CSS3, Flexbox, Grid, and modern design principles. Created accessible and user-friendly interfaces across all device sizes.',
    link: 'https://drive.google.com/file/d/1orQh1YlSYLvf_ZWnZbtWhCm-8FgdH3EP/view'
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <h2 className="section-title">Certificates</h2>

        <div className="certificates-grid">
          {certificatesData.map((cert, index) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="certificate-card"
            >
              <div>
                <div className="certificate-header">
                  <span className="certificate-issuer">{cert.issuer}</span>
                  <span className="certificate-date">{cert.date}</span>
                </div>

                <h3 className="certificate-title">{cert.title}</h3>
                <p className="certificate-description">{cert.description}</p>
              </div>

              <div className="certificate-footer">
                <span className="certificate-meta">
                  {cert.issuer} · {cert.date}
                </span>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  View Certificate →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
