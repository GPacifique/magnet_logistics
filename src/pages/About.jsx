import './About.css';

function About() {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title">About Magnet Logistics</h1>
          <p className="page-subtitle">Your trusted partner in global logistics solutions</p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>To provide reliable, efficient, and innovative logistics solutions that exceed customer expectations while maintaining the highest standards of safety and professionalism.</p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">👁️</div>
              <h2>Our Vision</h2>
              <p>To be the leading logistics provider globally, recognized for our commitment to excellence, innovation, and sustainable business practices that create lasting value for our clients.</p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">⭐</div>
              <h2>Our Values</h2>
              <ul className="values-list">
                <li>Integrity and Transparency</li>
                <li>Customer-Centric Approach</li>
                <li>Innovation and Excellence</li>
                <li>Safety and Reliability</li>
                <li>Teamwork and Respect</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>Founded in 2005, Magnet Logistics has grown from a small local freight company to a nationwide logistics powerhouse. Our journey began with a simple mission: to provide reliable transportation services that businesses could depend on.</p>
              <p>Over the years, we've expanded our services to include international freight, warehousing, and comprehensive supply chain solutions. Today, we serve thousands of clients across multiple industries, from small businesses to Fortune 500 companies.</p>
              <p>Our success is built on strong relationships, cutting-edge technology, and a team of dedicated professionals who are passionate about logistics.</p>
            </div>
            <div className="story-image">
              <div className="story-placeholder">
                <span>🏢</span>
                <p>Our headquarters and main distribution center</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="statistics">
        <div className="container">
          <h2 className="section-title">Our Achievements</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">20+</div>
              <div className="stat-label">Years of Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">500K+</div>
              <div className="stat-label">Deliveries Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">250+</div>
              <div className="stat-label">Fleet Vehicles</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Regions Served</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">2,000+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">99.8%</div>
              <div className="stat-label">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Overview */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Our Leadership Team</h2>
          <p className="section-subtitle">Meet the experts driving our success</p>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-photo">
                <span>👨‍💼</span>
              </div>
              <h3>David Martinez</h3>
              <p className="team-role">Chief Executive Officer</p>
              <p className="team-bio">25+ years of logistics industry experience</p>
            </div>
            <div className="team-card">
              <div className="team-photo">
                <span>👩‍💼</span>
              </div>
              <h3>Jennifer Lee</h3>
              <p className="team-role">Chief Operations Officer</p>
              <p className="team-bio">Expert in supply chain optimization</p>
            </div>
            <div className="team-card">
              <div className="team-photo">
                <span>👨‍💼</span>
              </div>
              <h3>Robert Chen</h3>
              <p className="team-role">Chief Technology Officer</p>
              <p className="team-bio">Leading our digital transformation</p>
            </div>
            <div className="team-card">
              <div className="team-photo">
                <span>👩‍💼</span>
              </div>
              <h3>Emily Thompson</h3>
              <p className="team-role">Chief Financial Officer</p>
              <p className="team-bio">Strategic financial planning expert</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <div className="container">
          <h2 className="section-title">Why Choose Magnet Logistics?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">✅</div>
              <h3>Proven Track Record</h3>
              <p>Two decades of excellence in logistics services</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Insured</h3>
              <p>Fully insured shipments with comprehensive coverage</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💻</div>
              <h3>Advanced Technology</h3>
              <p>State-of-the-art tracking and management systems</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🌟</div>
              <h3>Customer Support</h3>
              <p>24/7 dedicated support team ready to assist</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🌱</div>
              <h3>Eco-Friendly</h3>
              <p>Committed to sustainable logistics practices</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <h3>Transparent Pricing</h3>
              <p>No hidden fees, clear and competitive rates</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
