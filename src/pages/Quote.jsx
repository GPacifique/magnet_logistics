import { useState } from 'react';
import './Quote.css';

function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    pickupLocation: '',
    destination: '',
    cargoType: '',
    weight: '',
    volume: '',
    deliveryDeadline: ''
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
    // Simulate form submission
    console.log('Quote request submitted:', formData);
    setSubmitted(true);
    
    // Reset after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        pickupLocation: '',
        destination: '',
        cargoType: '',
        weight: '',
        volume: '',
        deliveryDeadline: ''
      });
    }, 5000);
  };

  return (
    <div className="quote">
      {/* Hero Section */}
      <section className="quote-hero">
        <div className="container">
          <h1 className="page-title">Request a Quote</h1>
          <p className="page-subtitle">Get competitive pricing for your shipment in minutes</p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="quote-section">
        <div className="container">
          <div className="quote-content">
            {/* Form Benefits */}
            <div className="quote-benefits">
              <h2>Why Get a Quote?</h2>
              <div className="benefit-list">
                <div className="benefit-item">
                  <span className="benefit-icon">💰</span>
                  <div>
                    <h3>Competitive Pricing</h3>
                    <p>Get the best rates tailored to your needs</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">⚡</span>
                  <div>
                    <h3>Quick Response</h3>
                    <p>Receive quotes within 2-4 hours</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">📋</span>
                  <div>
                    <h3>Detailed Breakdown</h3>
                    <p>Transparent pricing with no hidden fees</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">🔒</span>
                  <div>
                    <h3>No Obligation</h3>
                    <p>Free quotes with no commitment required</p>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Prefer to Talk?</h3>
                <p>Call us directly for immediate assistance</p>
                <a href="tel:+15551234567" className="phone-link">📞 +1 (555) 123-4567</a>
                <p className="availability">Available 24/7</p>
              </div>
            </div>

            {/* Quote Form */}
            <div className="quote-form-container">
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">✅</div>
                  <h2>Quote Request Submitted!</h2>
                  <p>Thank you for your request. Our team will review your information and send you a detailed quote within 2-4 hours.</p>
                  <p>A confirmation email has been sent to <strong>{formData.email}</strong></p>
                  <button onClick={() => setSubmitted(false)} className="btn btn-primary">Submit Another Quote</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="quote-form">
                  <h2>Fill in Your Details</h2>
                  
                  <div className="form-section">
                    <h3>Contact Information</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">Full Name *</label>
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
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Shipment Details</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="pickupLocation">Pickup Location *</label>
                        <input
                          type="text"
                          id="pickupLocation"
                          name="pickupLocation"
                          placeholder="City, State or ZIP"
                          value={formData.pickupLocation}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="destination">Destination *</label>
                        <input
                          type="text"
                          id="destination"
                          name="destination"
                          placeholder="City, State or ZIP"
                          value={formData.destination}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="cargoType">Cargo Type *</label>
                      <select
                        id="cargoType"
                        name="cargoType"
                        value={formData.cargoType}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select cargo type</option>
                        <option value="general">General Cargo</option>
                        <option value="perishable">Perishable Goods</option>
                        <option value="hazardous">Hazardous Materials</option>
                        <option value="oversized">Oversized/Heavy</option>
                        <option value="fragile">Fragile Items</option>
                        <option value="vehicles">Vehicles</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="weight">Weight (kg) *</label>
                        <input
                          type="number"
                          id="weight"
                          name="weight"
                          placeholder="e.g., 500"
                          value={formData.weight}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="volume">Volume (m³)</label>
                        <input
                          type="number"
                          id="volume"
                          name="volume"
                          placeholder="e.g., 5"
                          value={formData.volume}
                          onChange={handleChange}
                          step="0.1"
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="deliveryDeadline">Delivery Deadline *</label>
                      <input
                        type="date"
                        id="deliveryDeadline"
                        name="deliveryDeadline"
                        value={formData.deliveryDeadline}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-large">Get Your Quote</button>
                  <p className="form-note">* Required fields</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="quote-faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How long does it take to receive a quote?</h3>
              <p>Most quotes are delivered within 2-4 hours during business hours. Complex shipments may take up to 24 hours.</p>
            </div>
            <div className="faq-item">
              <h3>Is there a fee for getting a quote?</h3>
              <p>No, all quotes are completely free with no obligation to proceed with the shipment.</p>
            </div>
            <div className="faq-item">
              <h3>What information do I need to provide?</h3>
              <p>Basic shipment details including pickup/destination locations, cargo type, weight, and preferred delivery date.</p>
            </div>
            <div className="faq-item">
              <h3>Can I modify my quote request?</h3>
              <p>Yes, contact us at any time to update your shipment details and we'll provide a revised quote.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Quote;
