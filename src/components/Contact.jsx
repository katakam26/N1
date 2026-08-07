import React, { useState } from 'react';
import { Mail, MapPin, Phone, ExternalLink, BookOpen, MessageSquare, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  return (
    <section id="contact" className="contact-section section-dark">
      <div className="container contact-grid">
        {/* Contact Info Panel */}
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2 className="section-title text-light">Contact Information</h2>
          <p className="contact-desc">
            Feel free to reach out for collaborations, academic inquiries, or student research opportunities.
          </p>

          <div className="info-list">
            <div className="info-item">
              <MapPin className="info-icon" size={24} />
              <div>
                <h4>Office Address</h4>
                <p>
                  Room No. N105, Old SCIS building,<br />
                  School of Computer and Information Sciences,<br />
                  University of Hyderabad, Prof C.R. Rao Road,<br />
                  Gachibowli, Hyderabad, Telangana, BHARAT - 500046
                </p>
              </div>
            </div>

            <div className="info-item">
              <Mail className="info-icon" size={24} />
              <div>
                <h4>Email Addresses</h4>
                <p>
                  <a href="mailto:nagamanics@uohyd.ac.in" className="contact-link">nagamanics@uohyd.ac.in</a><br />
                  <a href="mailto:dcw2@uohyd.ac.in" className="contact-link text-muted">dcw2@uohyd.ac.in</a>
                </p>
              </div>
            </div>

            <div className="info-item">
              <Phone className="info-icon" size={24} />
              <div>
                <h4>Office Phone</h4>
                <p>
                  <a href="tel:040-23134018" className="contact-link">040-23134018</a>
                </p>
              </div>
            </div>
          </div>

          <div className="social-links-container">
            <h4>Academic Networks</h4>
            <div className="social-buttons">
              <a href="https://scholar.google.com/citations?user=xboicIYAAAAJ" target="_blank" rel="noopener noreferrer" className="social-btn scholar" title="Google Scholar">
                <BookOpen size={20} />
                <span>Scholar</span>
              </a>
              <a href="https://in.linkedin.com/in/dr-nagamani-molakatala-42385936" target="_blank" rel="noopener noreferrer" className="social-btn linkedin" title="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                <span>LinkedIn</span>
              </a>
              <a href="https://www.researchgate.net/profile/Nagamani-Molakatala" target="_blank" rel="noopener noreferrer" className="social-btn researchgate" title="ResearchGate">
                <ExternalLink size={20} />
                <span>ResearchGate</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form Panel */}
        <div className="contact-form-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="form-title">Send a Message</h3>
            
            {submitted ? (
              <div className="submission-success">
                <MessageSquare className="success-icon" size={32} />
                <h4>Thank You!</h4>
                <p>Your message has been sent successfully. Dr. Nagamani will get back to you shortly.</p>
                <button type="button" className="btn-secondary" onClick={() => setSubmitted(false)}>Send another message</button>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="Message subject..."
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary form-submit-btn">
                  <Send size={16} />
                  Send Message
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-container">
        <div className="container footer-content">
          <div className="footer-brand">
            <span className="footer-logo">DR. NAGAMANI MOLAKATALA</span>
            <p>Associate Professor at SCIS, University of Hyderabad</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#research">Research</a>
            <a href="#publications">Publications</a>
            <a href="#teaching">Teaching</a>
          </div>
          <div className="footer-copy">
            <p>© {new Date().getFullYear()} Dr. Nagamani Molakatala. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
