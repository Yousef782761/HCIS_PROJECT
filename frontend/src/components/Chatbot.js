import React, { useState } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! 👋 How can I help you today?', sender: 'bot' },
  ]);
  const [input, setInput] = useState('');

  const faqData = {
    'book appointment': 'To book an appointment: 1) Go to "Book Appointment" page 2) Select a doctor 3) Choose date and time 4) Enter reason for visit 5) Click "Book Appointment"',
    'view records': 'To view your medical records: 1) Go to "Medical Records" in your dashboard 2) All your past records will be displayed with diagnosis and treatment details',
    'pay bills': 'To pay bills: 1) Go to "Bills" section 2) Click "Pay" button next to unpaid bills 3) Enter payment amount 4) Confirm payment',
    'view prescriptions': 'To view prescriptions: 1) Go to "Prescriptions" in your dashboard 2) You can see all prescriptions issued by your doctors',
    'contact support': 'For support, please contact the admin through the system or call the hospital helpline.',
    'change password': 'To change password: Go to Settings > Account > Change Password',
    'appointment reminder': 'You will receive appointment reminders on your registered email before the scheduled appointment.',
    'cancel appointment': 'To cancel an appointment: Go to "My Appointments" > Select appointment with "Pending" status > Click "Cancel"',
    'hello': 'Hi there! How can I assist you?',
    'help': 'I can help you with: booking appointments, viewing medical records, paying bills, viewing prescriptions, and more!',
  };

  const getResponse = (userMessage) => {
    const message = userMessage.toLowerCase().trim();
    
    for (const [key, value] of Object.entries(faqData)) {
      if (message.includes(key)) {
        return value;
      }
    }
    
    return "I'm sorry, I don't understand that question. Try asking about: booking appointments, viewing records, paying bills, prescriptions, or type 'help' for more options.";
  };

  const handleSendMessage = () => {
    if (input.trim() === '') return;

    const newUserMessage = { id: messages.length + 1, text: input, sender: 'user' };
    setMessages([...messages, newUserMessage]);

    const botResponse = getResponse(input);
    const newBotMessage = {
      id: messages.length + 2,
      text: botResponse,
      sender: 'bot',
    };
    setMessages((prev) => [...prev, newBotMessage]);
    setInput('');
  };

  const chatbotStyle = {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    fontFamily: 'Arial, sans-serif',
    zIndex: 1000,
  };

  const buttonStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.3s ease',
  };

  const windowStyle = {
    position: 'absolute',
    bottom: '80px',
    right: '0',
    width: '350px',
    height: '500px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    display: 'flex',
    flexDirection: 'column',
  };

  const headerStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '15px',
    borderRadius: '8px 8px 0 0',
    fontWeight: 'bold',
  };

  const messagesStyle = {
    flex: 1,
    overflow: 'auto',
    padding: '15px',
    backgroundColor: '#f5f5f5',
  };

  const messageStyle = (sender) => ({
    marginBottom: '10px',
    display: 'flex',
    justifyContent: sender === 'user' ? 'flex-end' : 'flex-start',
  });

  const messageBubbleStyle = (sender) => ({
    backgroundColor: sender === 'user' ? '#007bff' : '#e9ecef',
    color: sender === 'user' ? 'white' : '#333',
    padding: '10px 15px',
    borderRadius: '8px',
    maxWidth: '80%',
    wordWrap: 'break-word',
  });

  const inputAreaStyle = {
    display: 'flex',
    gap: '10px',
    padding: '10px',
    borderTop: '1px solid #ddd',
  };

  const inputStyle = {
    flex: 1,
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
  };

  const sendButtonStyle = {
    padding: '8px 15px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  return (
    <div style={chatbotStyle}>
      <button
        style={buttonStyle}
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={(e) => (e.target.style.backgroundColor = '#0056b3')}
        onMouseLeave={(e) => (e.target.style.backgroundColor = '#007bff')}
      >
        💬
      </button>

      {isOpen && (
        <div style={windowStyle}>
          <div style={headerStyle}>Start Med Assistant</div>

          <div style={messagesStyle}>
            {messages.map((msg) => (
              <div key={msg.id} style={messageStyle(msg.sender)}>
                <div style={messageBubbleStyle(msg.sender)}>{msg.text}</div>
              </div>
            ))}
          </div>

          <div style={inputAreaStyle}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a question..."
              style={inputStyle}
            />
            <button style={sendButtonStyle} onClick={handleSendMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
