import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-left">
          <span className="contact-eyebrow">CONTACT</span>
          <h2 className="contact-headline">
            Let's build something<br />together.
          </h2>
          <p className="contact-description">
            Whether you have a project in mind, want to collaborate on open source, or
            just want to say hello — I'd love to hear from you.
          </p>

          <div className="contact-details">
            <div className="detail-item">
              <span className="detail-label">EMAIL</span>
              <a href="mailto:ak4791475@gmail.com" className="detail-value">ak4791475@gmail.com</a>
            </div>
            <div className="detail-item">
              <span className="detail-label">LINKEDIN</span>
              <a href="https://www.linkedin.com/in/abhishek266/" className="detail-value" target="_blank" rel="noopener noreferrer">linkedin.com/in/abhishek266</a>
            </div>
            <div className="detail-item">
              <span className="detail-label">GITHUB</span>
              <a href="https://github.com/Kabhi001" className="detail-value" target="_blank" rel="noopener noreferrer">github.com/Kabhi001</a>
            </div>
            <div className="detail-item">
              <span className="detail-label">LOCATION</span>
              <span className="detail-value">Punjab, India</span>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="contact-form-container">
            <h3 className="form-heading">Send a message</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-inputs-wrapper">
                <div className="form-group">
                  <label htmlFor="name">NAME</label>
                  <input type="text" id="name" placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">EMAIL</label>
                  <input type="email" id="email" placeholder="your@email.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">MESSAGE</label>
                  <textarea id="message" placeholder="Tell me about your project..." rows="1"></textarea>
                </div>
              </div>
              <button type="submit" className="submit-btn">SEND MESSAGE</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
