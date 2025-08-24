import React, { useState } from 'react';
import './Notifications.css'
import { useNavigate } from 'react-router-dom'; // if you're using react-router-dom

const StudentNotifications = () => {
  const navigate = useNavigate(); // for navigation
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'group',
      title: 'Assigned to Group Project',
      message: 'You have been assigned to work on the Data Science project with Team A.',
      time: '10 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'feedback',
      title: 'Supervisor Feedback',
      message: 'Dr. Smith has provided feedback on your research proposal draft.',
      time: '2 hours ago',
      read: false
    },
    {
      id: 3,
      type: 'chat',
      title: 'New Chat Message',
      message: 'Sarah: "Hey, did you get a chance to review the latest dataset?"',
      time: '5 hours ago',
      read: true
    },
    {
      id: 4,
      type: 'verification',
      title: 'Document Verification',
      message: 'Your transcript has been verified by the administration office.',
      time: '1 day ago',
      read: false
    }
  ]);

  const iconClasses = {
    group: 'bi bi-people-fill',
    feedback: 'bi bi-chat-square-text-fill',
    chat: 'bi bi-chat-left-text-fill',
    verification: 'bi bi-check-circle-fill'
  };

  const iconColors = {
    group: 'bg-info',
    feedback: 'bg-warning',
    chat: 'bg-success',
    verification: 'bg-primary'
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h4 className="mb-0">My Notifications</h4>
              <button onClick={markAllAsRead} className="btn btn-sm btn-light">
                <i className="bi bi-check2-all me-1"></i> Mark all as read
              </button>
            </div>
            <div className="card-body p-0">
              <div className="list-group list-group-flush rounded">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`list-group-item notification-item d-flex align-items-center ${notif.read ? 'opacity-50 bg-light' : ''}`}
                  >
                    <div className={`icon-bg text-white me-3 ${iconColors[notif.type]}`}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <i className={iconClasses[notif.type]}></i>
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center">
                        <h6 className="mb-1">{notif.title}</h6>
                        <small className="text-muted">{notif.time}</small>
                      </div>
                      <p className="mb-1 text-muted">{notif.message}</p>
                    </div>
                    {!notif.read ? (
                      <span className="badge unread-badge bg-danger ms-2">NEW</span>
                    ) : (
                      <button
                        onClick={() => markAsRead(notif.id)}
                        className="btn btn-sm btn-outline-secondary ms-2"
                      >
                        <i className="bi bi-check-lg"></i>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="card-footer text-end">
              <button
                className="btn btn-outline-primary"
                onClick={() => navigate('/student')} // route to your main student page
              >
                <i className="bi bi-arrow-left me-1"></i> Back to Students
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentNotifications;
