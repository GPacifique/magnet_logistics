import { useState } from 'react';
import './ChatWidget.css';

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Chat message:', message);
      // Here you would integrate with your chat service
      setMessage('');
    }
  };

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">👋</div>
              <div>
                <h4>Magnet Logistics Support</h4>
                <span className="chat-status">● Online</span>
              </div>
            </div>
            <button onClick={toggleChat} className="chat-close" aria-label="Close chat">×</button>
          </div>

          <div className="chat-messages">
            <div className="chat-message bot">
              <div className="message-content">
                <p>Hello! Welcome to Magnet Logistics. How can we help you today?</p>
                <span className="message-time">Just now</span>
              </div>
            </div>
            <div className="quick-replies">
              <button className="quick-reply">Track my shipment</button>
              <button className="quick-reply">Get a quote</button>
              <button className="quick-reply">Pricing information</button>
            </div>
          </div>

          <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="chat-input"
            />
            <button type="submit" className="chat-send" aria-label="Send message">➤</button>
          </form>
        </div>
      )}

      <button 
        className={`chat-toggle ${isOpen ? 'open' : ''}`} 
        onClick={toggleChat}
        aria-label="Toggle chat"
      >
        {isOpen ? '×' : '💬'}
      </button>
    </div>
  );
}

export default ChatWidget;
