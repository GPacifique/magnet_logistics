import { useState } from 'react';
import './WhatsAppButton.css';

function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const phoneNumber = '15551234567'; // Format: country code + number without +

  const handleClick = () => {
    const message = encodeURIComponent('Hello! I would like to inquire about your logistics services.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      className="whatsapp-button"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={handleClick}
    >
      <div className="whatsapp-icon">
        💬
      </div>
      {showTooltip && (
        <div className="whatsapp-tooltip">
          Chat with us on WhatsApp
        </div>
      )}
    </div>
  );
}

export default WhatsAppButton;
