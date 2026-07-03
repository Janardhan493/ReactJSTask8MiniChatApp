
import React, { useState } from 'react';
import './Task8ChatApp.css'; 

const ChatApp = () => {
  // Step 2: useState hooks to manage state
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([]);

  // Handle typing in the input field
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Handle sending the message
  const handleSendMessage = (e) => {
    e.preventDefault(); 

    // Validation: Don't send empty or whitespace-only messages
    if (inputValue.trim() === '') return;

    // Add the new message to the list and clear the input field
    setMessages([...messages, inputValue]);
    setInputValue('');
  };

  return (
    <div className="chat-wrapper">
      <h2>Mini Chat Application</h2>
      
      {/* Step 1: UI Setup Inside Chat Container */}
      <div className="chat-container">
        <form onSubmit={handleSendMessage} className="chat-input-area">
          <input
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            onChange={handleInputChange}
            className="chat-input"
          />
          <button type="submit" className="send-btn">
            Send Message
          </button>
        </form>
      </div>

      {/* Step 2: Dynamic Rendering of Messages */}
      <div className="messages-display">
        <h3>Messages</h3>
        {messages.length === 0 ? (
          <p className="no-messages">No messages sent yet.</p>
        ) : (
          <ul className="message-list">
            {messages.map((msg, index) => (
              <li key={index} className="message-item">
                {msg}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ChatApp;