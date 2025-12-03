import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Home.css';

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    {
      url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80',
      alt: 'Logistics trucks on highway'
    },
    {
      url: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1920&q=80',
      alt: 'Warehouse operations'
    },
    {
      url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1920&q=80',
      alt: 'Cargo containers'
    },
    {
      url: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1920&q=80',
      alt: 'Air freight cargo plane'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-slider">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image.url})` }}
            >
              <div className="hero-slide-overlay"></div>
            </div>
          ))}
        </div>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Delivering Your Cargo with Speed & Precision</h1>
            <p className="hero-subtitle">Your Cargo, Our Commitment.</p>
            <div className="hero-buttons">
              <Link to="/quote" className="btn btn-primary">Request a Quote</Link>
              <Link to="/tracking" className="btn btn-secondary">Track Shipment</Link>
            </div>
          </div>
          <div className="hero-indicators">
            {heroImages.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights">
        <div className="container">
          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="highlight-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>On-time delivery guaranteed with our optimized logistics network</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">📍</div>
              <h3>Real-Time Tracking</h3>
              <p>Track your shipments 24/7 with our advanced tracking system</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">💰</div>
              <h3>Affordable Pricing</h3>
              <p>Competitive rates without compromising on service quality</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🌍</div>
              <h3>Nationwide Coverage</h3>
              <p>Extensive network covering all major cities and regions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="featured-services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive logistics solutions tailored to your needs</p>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🚚</div>
              <h3>Road Freight</h3>
              <p>Reliable ground transportation for all cargo types</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">✈️</div>
              <h3>Air Freight</h3>
              <p>Fast international shipping via air cargo</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">🚢</div>
              <h3>Sea Freight</h3>
              <p>Cost-effective ocean freight for bulk shipments</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">📦</div>
              <h3>Warehousing</h3>
              <p>Secure storage and distribution facilities</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Last-Mile Delivery</h3>
              <p>Final delivery to your customer's doorstep</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">💼</div>
              <h3>Logistics Consultancy</h3>
              <p>Expert advice to optimize your supply chain</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials-slider">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Magnet Logistics has been our trusted partner for over 3 years. Their reliability and customer service are unmatched."</p>
                <div className="testimonial-author">
                  <strong>John Smith</strong>
                  <span>CEO, TechCorp Industries</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Fast, efficient, and professional. They handle our international shipments with care and precision every time."</p>
                <div className="testimonial-author">
                  <strong>Sarah Johnson</strong>
                  <span>Operations Manager, Global Trade Co.</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The real-time tracking system gives us peace of mind. We always know exactly where our cargo is."</p>
                <div className="testimonial-author">
                  <strong>Michael Chen</strong>
                  <span>Logistics Director, Premium Goods Ltd.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Form */}
      <section className="quick-contact">
        <div className="container">
          <div className="quick-contact-content">
            <div className="quick-contact-info">
              <h2>Get in Touch</h2>
              <p>Have questions? We're here to help. Contact us today for a free consultation.</p>
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <span>info@magnetlogistics.com</span>
                </div>
              </div>
            </div>
            <form className="quick-contact-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="tel" placeholder="Phone Number" required />
              <textarea placeholder="Your Message" rows="4" required></textarea>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
