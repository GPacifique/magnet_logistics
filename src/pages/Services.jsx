import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  const services = [
    {
      icon: '🚚',
      title: 'Road Freight',
      description: 'Reliable ground transportation services for all types of cargo, from small parcels to full truckloads.',
      features: [
        'Full Truckload (FTL) & Less-than-Truckload (LTL)',
        'Temperature-controlled transport',
        'Expedited delivery options',
        'Door-to-door service',
        'Real-time GPS tracking'
      ]
    },
    {
      icon: '✈️',
      title: 'Air Freight',
      description: 'Fast and efficient international air cargo services for time-sensitive shipments worldwide.',
      features: [
        'Express and economy air freight',
        'Customs clearance assistance',
        'Hazardous materials handling',
        'Charter flight options',
        'Global network coverage'
      ]
    },
    {
      icon: '🚢',
      title: 'Sea Freight',
      description: 'Cost-effective ocean freight solutions for bulk shipments and international cargo.',
      features: [
        'FCL (Full Container Load)',
        'LCL (Less than Container Load)',
        'Roll-on/Roll-off services',
        'Port-to-port and door-to-door',
        'Container tracking'
      ]
    },
    {
      icon: '📦',
      title: 'Warehousing & Distribution',
      description: 'Secure storage facilities with comprehensive inventory management and distribution services.',
      features: [
        'Climate-controlled facilities',
        '24/7 security and monitoring',
        'Inventory management systems',
        'Pick and pack services',
        'Cross-docking capabilities'
      ]
    },
    {
      icon: '🏠',
      title: 'Last-Mile Delivery',
      description: 'Efficient final delivery solutions ensuring your products reach customers quickly and safely.',
      features: [
        'Same-day and next-day delivery',
        'Signature confirmation',
        'Flexible delivery windows',
        'Returns management',
        'White-glove service available'
      ]
    },
    {
      icon: '💼',
      title: 'Logistics Consultancy',
      description: 'Expert advice and strategic planning to optimize your supply chain and reduce costs.',
      features: [
        'Supply chain analysis',
        'Route optimization',
        'Cost reduction strategies',
        'Technology implementation',
        'Process improvement consulting'
      ]
    }
  ];

  return (
    <div className="services">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">Comprehensive logistics solutions tailored to your business needs</p>
        </div>
      </section>

      {/* Services List */}
      <section className="services-list">
        <div className="container">
          {services.map((service, index) => (
            <div key={index} className="service-detail-card" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="service-detail-header">
                <div className="service-detail-icon">{service.icon}</div>
                <div>
                  <h2>{service.title}</h2>
                  <p className="service-description">{service.description}</p>
                </div>
              </div>
              <div className="service-detail-features">
                <h3>Key Features:</h3>
                <ul>
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
              <Link to="/quote" className="btn btn-primary">Request Quote</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Our simple and efficient process</p>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Request Quote</h3>
              <p>Tell us about your shipment requirements</p>
            </div>
            <div className="process-arrow">→</div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Get Pricing</h3>
              <p>Receive competitive quotes within hours</p>
            </div>
            <div className="process-arrow">→</div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Book Service</h3>
              <p>Confirm and schedule your shipment</p>
            </div>
            <div className="process-arrow">→</div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Track & Deliver</h3>
              <p>Monitor in real-time until safe delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="industries-section">
        <div className="container">
          <h2 className="section-title">Industries We Serve</h2>
          <div className="industries-grid">
            <div className="industry-card">
              <span className="industry-icon">🏭</span>
              <h3>Manufacturing</h3>
            </div>
            <div className="industry-card">
              <span className="industry-icon">🛒</span>
              <h3>Retail & E-commerce</h3>
            </div>
            <div className="industry-card">
              <span className="industry-icon">🏥</span>
              <h3>Healthcare & Pharma</h3>
            </div>
            <div className="industry-card">
              <span className="industry-icon">🍔</span>
              <h3>Food & Beverage</h3>
            </div>
            <div className="industry-card">
              <span className="industry-icon">🔧</span>
              <h3>Automotive</h3>
            </div>
            <div className="industry-card">
              <span className="industry-icon">💻</span>
              <h3>Technology</h3>
            </div>
            <div className="industry-card">
              <span className="industry-icon">🏗️</span>
              <h3>Construction</h3>
            </div>
            <div className="industry-card">
              <span className="industry-icon">👗</span>
              <h3>Fashion & Apparel</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Contact us today for a customized logistics solution</p>
          <div className="cta-buttons">
            <Link to="/quote" className="btn btn-primary">Request a Quote</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
