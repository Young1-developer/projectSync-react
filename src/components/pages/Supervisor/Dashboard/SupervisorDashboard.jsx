import React, { useState, useEffect } from 'react';
import ManageGroup from '../ManageGroup/ManageGroup';
import VerifyStudents from '../VerifyStudent/VerifyStudent';
import SupervisorProfileSettings from '../Profile/SupervisorProfileSettings';

const sections = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
  { id: 'manage-groups', label: 'Manage Groups', icon: 'bi-people' },
  { id: 'verify-students', label: 'Verify Students', icon: 'bi-person-plus' },
  { id: 'supervisor-profile', label: 'Profile Settings', icon: 'bi-gear' },
  
];

const mockData = {
  totalStudents: 15,
  verifiedStudents: 15,
  studentsAssigned: 12,
  projectsCompleted: 20,
  
};

export default function SupervisorDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [data, setData] = useState({});

  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New student assigned', read: false, time: '2 mins ago' },
    { id: 2, message: 'Group A created', read: true, time: '10 mins ago' },
  ]);
  
  const [showNotifications, setShowNotifications] = useState(false);
  

  const pushNotification = (msg) => {
    const newNote = {
      id: Date.now(),
      message: msg,
      read: false,
      time: new Date().toLocaleTimeString(),
    };
    setNotifications((prev) => [newNote, ...prev]);
  };
  

  useEffect(() => {
    setTimeout(() => {
      pushNotification('Welcome back, Supervisor!');
    }, 1000);
  }, []);
  

  useEffect(() => {
    setData(mockData);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <>
            <h2 className="mb-4">Dashboard Overview</h2>
            <div className="row">
              <StatCard title="Total Students" value={data.totalStudents} icon="bi-people-fill" bg="primary" />
              <StatCard title="Verified Students" value={data.verifiedStudents} icon="bi-check-circle-fill" bg="success" />
              <StatCard title="Students Assigned" value={data.studentsAssigned} icon="bi-person-badge" bg="info" />
              <StatCard title="Projects Completed" value={data.projectsCompleted} icon="bi-clipboard-check" bg="warning" />
            </div>
           
          </>
        );
      case 'manage-groups':
        return <ManageGroup />;
      case 'verify-students':
        return <VerifyStudents />;
      case 'supervisor-profile':
        return <SupervisorProfileSettings />;
      default:
        return null;
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3 col-lg-2 sidebar p-0 bg-light" style={{ height: '100vh' }}>
          <div className="p-3">
            <h4 className="text-center">Supervisor</h4>
            <hr />
            <ul className="nav flex-column">
              {sections.map(({ id, label, icon }) => (
                <li className="nav-item" key={id}>
                  <button
                    className={`nav-link btn text-start w-100 ${activeSection === id ? 'active' : ''}`}
                    onClick={() => setActiveSection(id)}
                  >
                    <i className={`bi ${icon} me-2`}></i>{label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-md-9 col-lg-10 ms-sm-auto px-4 py-4">
          
{/* Notification */}
        <div className="d-flex justify-content-end align-items-center mb-3">
  <div className="position-relative" style={{ cursor: 'pointer' }} onClick={() => setShowNotifications(!showNotifications)}>
    <i className="bi bi-bell fs-4"></i>
    {notifications.some(n => !n.read) && (
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
        {notifications.filter(n => !n.read).length}
      </span>
    )}
  </div>
</div>

{/* Notification Dropdown */}

{showNotifications && (
  <div className="card shadow-sm mb-4" style={{ maxWidth: '400px' }}>
    <div className="card-header d-flex justify-content-between">
      <span>Notifications</span>
      <button className="btn btn-sm btn-link" onClick={() =>
        setNotifications(notifications.map(n => ({ ...n, read: true })))
      }>
        Mark all as read
      </button>
    </div>
    <ul className="list-group list-group-flush">
      {notifications.length === 0 ? (
        <li className="list-group-item text-muted">No notifications</li>
      ) : (
        notifications.map((n) => (
          <li key={n.id} className={`list-group-item ${n.read ? '' : 'fw-bold'}`}>
            <div className="d-flex justify-content-between">
              <span>{n.message}</span>
              <small className="text-muted">{n.time}</small>
            </div>
          </li>
        ))
      )}
    </ul>
  </div>
)}

          {renderSection()}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, bg }) {
  return (
    <div className="col-md-3 mb-4">
      <div className={`card text-white bg-${bg} h-100`}>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <h2 className="card-text">{value}</h2>
          <i className={`bi ${icon} float-end`} style={{ fontSize: '2rem' }}></i>
        </div>
      </div>
    </div>
  );
}
