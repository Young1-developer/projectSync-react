import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Tab, Tabs } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import './StudentChat.css';

const mockGroupMessages = [
  { text: "Hello everyone! Welcome to the group chat.", incoming: true, time: "10:30 AM" },
  { text: "Hi! Excited to be here.", incoming: false, time: "10:32 AM" },
  { text: "Does anyone have questions about the assignment?", incoming: true, time: "10:35 AM" }
];

const mockPrivateMessages = [
  { text: "Hello, this is your supervisor. How can I help you?", incoming: true, time: "09:15 AM" },
  { text: "Hi, I needed some guidance on the research topic.", incoming: false, time: "09:20 AM" }
];

const ChatBox = ({ messages, setMessages, placeholder }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage = {
      text: input,
      incoming: false,
      time: getCurrentTime(),
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');

    // Simulate reply
    if (Math.random() > 0.3) {
      setTimeout(() => {
        const responses = [
          "Thanks for your message!",
          "I'll get back to you on that.",
          "Interesting point!",
          "Can you elaborate on that?",
          "Let me check and get back to you."
        ];
        const response = {
          text: responses[Math.floor(Math.random() * responses.length)],
          incoming: true,
          time: getCurrentTime(),
        };
        setMessages(prev => [...prev, response]);
      }, 1000 + Math.random() * 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <>

<nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <span className="navbar-brand">Student Chat</span>
      <div className="ms-auto">
        <Link to="/student" className="btn btn-light">
          ← Back to Dashboard
        </Link>
      </div>
    </nav>



      <div className="messages d-flex flex-column">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.incoming ? 'incoming' : 'outgoing'}`}>
            <div>{msg.text}</div>
            <div className="message-time">{msg.time}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input d-flex">
        <input
          type="text"
          className="form-control me-2"
          placeholder={placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="btn btn-primary" onClick={sendMessage}>
          <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </div>
    </>
  );
};

const getCurrentTime = () => {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${ampm}`;
};

const StudentChat = () => {
  const [groupMessages, setGroupMessages] = useState(mockGroupMessages);
  const [privateMessages, setPrivateMessages] = useState(mockPrivateMessages);

  return (
    <div className="container-fluid p-0">
      <div className="chat-container">
        <div className="chat-header d-flex justify-content-between align-items-center">
          <span>Student Chat</span>
          <span className="badge bg-light text-dark">Online</span>
        </div>
        <Tabs defaultActiveKey="group" id="chatTabs" className="chat-nav">
          <Tab eventKey="group" title="Group Chat">
            <ChatBox
              messages={groupMessages}
              setMessages={setGroupMessages}
              placeholder="Type your message..."
            />
          </Tab>
          <Tab eventKey="private" title="Private Chat">
            <ChatBox
              messages={privateMessages}
              setMessages={setPrivateMessages}
              placeholder="Type your message..."
            />
          </Tab>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentChat;