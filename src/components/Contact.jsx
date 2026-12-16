import React, { useState } from 'react';
import './Contact.css';

const CONTACT_EMAIL = 'ak4791475@gmail.com';
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'beb01827-0c12-4ac9-8c30-845bc47cb76d';
const REQUEST_TIMEOUT_MS = 10000;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setFeedback('Please fill in your name, email, and message.');
      return;
    }

    if (!WEB3FORMS_KEY) {
      setStatus('error');
      setFeedback('Email service is not configured yet. Add VITE_WEB3FORMS_KEY in .env.local.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name,
          email,
          message,
          subject: `Portfolio Message from ${name}`,
          from_name: 'Portfolio Contact Form',
          replyto: email
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus('success');
        setFeedback('Message sent successfully! Thank you for reaching out.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.message || 'Unable to send message right now.');
      }
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.name === 'AbortError'
          ? 'Request timed out. Please try again.'
          : err?.message || 'Failed to send message. Please try again.'
      );
    } finally {
      clearTimeout(timeoutId);
    }
  };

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
              <a href={`mailto:${CONTACT_EMAIL}`} className="detail-value">{CONTACT_EMAIL}</a>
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
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-inputs-wrapper">
                <div className="form-group">
                  <label htmlFor="name">NAME</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">EMAIL</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">MESSAGE</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    rows="2"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {feedback && (
                <p
                  className={`form-feedback ${status === 'success' ? 'success' : 'error'}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                className="submit-btn"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
