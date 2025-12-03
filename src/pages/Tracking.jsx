import { useState } from 'react';
import './Tracking.css';

function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setTrackingResult({
        trackingNumber: trackingNumber,
        status: 'In Transit',
        currentLocation: 'Los Angeles Distribution Center',
        origin: 'New York, NY',
        destination: 'San Francisco, CA',
        estimatedDelivery: 'December 5, 2025',
        timeline: [
          { date: '2025-12-01 09:00', location: 'New York, NY', status: 'Picked Up', completed: true },
          { date: '2025-12-01 15:30', location: 'Newark Hub', status: 'In Transit', completed: true },
          { date: '2025-12-02 08:00', location: 'Chicago, IL', status: 'In Transit', completed: true },
          { date: '2025-12-03 14:20', location: 'Los Angeles, CA', status: 'In Transit', completed: true },
          { date: '2025-12-05 10:00', location: 'San Francisco, CA', status: 'Out for Delivery', completed: false },
          { date: '2025-12-05 16:00', location: 'San Francisco, CA', status: 'Delivered', completed: false }
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="tracking">
      {/* Hero Section */}
      <section className="tracking-hero">
        <div className="container">
          <h1 className="page-title">Track Your Shipment</h1>
          <p className="page-subtitle">Real-time tracking for complete visibility</p>
        </div>
      </section>

      {/* Tracking Form */}
      <section className="tracking-section">
        <div className="container">
          <div className="tracking-card">
            <form onSubmit={handleSubmit} className="tracking-form">
              <div className="tracking-input-group">
                <input
                  type="text"
                  placeholder="Enter your tracking number"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="tracking-input"
                />
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Tracking...' : 'Track'}
                </button>
              </div>
            </form>

            {/* Tracking Result */}
            {trackingResult && (
              <div className="tracking-result">
                <div className="result-header">
                  <h2>Tracking Details</h2>
                  <span className="tracking-number-badge">#{trackingResult.trackingNumber}</span>
                </div>

                <div className="result-summary">
                  <div className="summary-item">
                    <span className="summary-label">Status:</span>
                    <span className={`summary-value status-${trackingResult.status.toLowerCase().replace(' ', '-')}`}>
                      {trackingResult.status}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Current Location:</span>
                    <span className="summary-value">{trackingResult.currentLocation}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Origin:</span>
                    <span className="summary-value">{trackingResult.origin}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Destination:</span>
                    <span className="summary-value">{trackingResult.destination}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Estimated Delivery:</span>
                    <span className="summary-value">{trackingResult.estimatedDelivery}</span>
                  </div>
                </div>

                {/* Timeline */}
                <div className="tracking-timeline">
                  <h3>Shipment History</h3>
                  <div className="timeline">
                    {trackingResult.timeline.map((event, index) => (
                      <div key={index} className={`timeline-item ${event.completed ? 'completed' : 'pending'}`}>
                        <div className="timeline-marker"></div>
                        <div className="timeline-content">
                          <div className="timeline-date">{event.date}</div>
                          <div className="timeline-location">{event.location}</div>
                          <div className="timeline-status">{event.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* How Tracking Works */}
          <div className="tracking-info">
            <h2>How Our Tracking System Works</h2>
            <div className="info-grid">
              <div className="info-card">
                <div className="info-icon">📱</div>
                <h3>Real-Time Updates</h3>
                <p>Track your shipment 24/7 with GPS-enabled tracking that updates every few minutes.</p>
              </div>
              <div className="info-card">
                <div className="info-icon">🔔</div>
                <h3>Notifications</h3>
                <p>Receive automatic email and SMS alerts at every major milestone of your delivery.</p>
              </div>
              <div className="info-card">
                <div className="info-icon">🗺️</div>
                <h3>Route Visibility</h3>
                <p>See the complete journey of your cargo from pickup to final delivery destination.</p>
              </div>
              <div className="info-card">
                <div className="info-icon">📊</div>
                <h3>Detailed History</h3>
                <p>Access comprehensive shipment history including timestamps and location details.</p>
              </div>
            </div>
          </div>

          {/* Sample Tracking Number */}
          <div className="sample-tracking">
            <p>💡 <strong>Try it out!</strong> Use sample tracking number: <code>MGL123456789</code></p>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="tracking-support">
        <div className="container">
          <h2>Need Help with Tracking?</h2>
          <p>Our support team is available 24/7 to assist you</p>
          <div className="support-buttons">
            <a href="tel:+15551234567" className="btn btn-primary">Call Support</a>
            <a href="https://wa.me/15551234567" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Tracking;
