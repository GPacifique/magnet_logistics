import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 5000);
  };

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">We're here to help. Get in touch with our team.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-content">
            {/* Contact Information */}
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📍</div>
                  <div className="method-content">
                    <h3>Visit Us</h3>
                    <p>1234 Logistics Avenue<br/>New York, NY 10001<br/>United States</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📞</div>
                  <div className="method-content">
                    <h3>Call Us</h3>
                    <p><a href="tel:+15551234567">+1 (555) 123-4567</a></p>
                    <p><a href="tel:+15551234568">+1 (555) 123-4568</a></p>
                    <span className="availability-badge">24/7 Available</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">✉️</div>
                  <div className="method-content">
                    <h3>Email Us</h3>
                    <p><a href="mailto:info@magnetlogistics.com">info@magnetlogistics.com</a></p>
                    <p><a href="mailto:support@magnetlogistics.com">support@magnetlogistics.com</a></p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">💬</div>
                  <div className="method-content">
                    <h3>WhatsApp</h3>
                    <p><a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">+1 (555) 123-4567</a></p>
                    <p>Chat with us instantly</p>
                  </div>
                </div>
              </div>

              <div className="business-hours">
                <h3>Business Hours</h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Monday - Friday:</span>
                    <span>8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Saturday:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Sunday:</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                </div>
                <p className="emergency-note">Emergency support available 24/7</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">✅</div>
                  <h2>Message Sent!</h2>
                  <p>Thank you for contacting us. We've received your message and will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <h2>Send Us a Message</h2>
                  
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-large">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title">Find Us</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-content">
                <span className="map-icon">🗺️</span>
                <p>1234 Logistics Avenue, New York, NY 10001</p>
                <a 
                  href="https://maps.google.com/?q=1234+Logistics+Avenue+New+York+NY+10001" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Offices */}
      <section className="regional-offices">
        <div className="container">
          <h2 className="section-title">Regional Offices</h2>
          <div className="offices-grid">
            <div className="office-card">
              <h3>🌆 New York (Headquarters)</h3>
              <p>1234 Logistics Avenue<br/>New York, NY 10001</p>
              <p><a href="tel:+15551234567">+1 (555) 123-4567</a></p>
            </div>
            <div className="office-card">
              <h3>🌉 Los Angeles</h3>
              <p>5678 Pacific Drive<br/>Los Angeles, CA 90001</p>
              <p><a href="tel:+15559876543">+1 (555) 987-6543</a></p>
            </div>
            <div className="office-card">
              <h3>🏙️ Chicago</h3>
              <p>9012 Lake Shore Blvd<br/>Chicago, IL 60601</p>
              <p><a href="tel:+15555551234">+1 (555) 555-1234</a></p>
            </div>
            <div className="office-card">
              <h3>🌴 Miami</h3>
              <p>3456 Ocean Avenue<br/>Miami, FL 33101</p>
              <p><a href="tel:+15554445678">+1 (555) 444-5678</a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
