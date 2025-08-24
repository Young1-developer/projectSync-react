import React from 'react';
import { Link } from 'react-router-dom';
import './StudentDashboard.css'; // Custom styles moved to CSS file


const StudentDashboard = () => {
  return (
    <div className="container py-5">
      {/* Welcome Header */}
      <div className="welcome-header animate__animated animate__fadeIn">
        <div className="row align-items-center">
          <div className="col-md-8">
            <h1 className="fw-bold">Welcome, Alex Johnson</h1>
            <p className="mb-0">Computer Science - Class of 2024</p>
          </div>
          <div className="col-md-4 text-md-end mt-3 mt-md-0">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="profile-img"
              alt="Profile"
            />
          </div>
        </div>
      </div>

      <div className="row">
        {/* Verification Status */}
        <div className="col-md-4">
          <div className="card dashboard-card animate__animated animate__fadeInLeft">
            <div className="card-body">
              <div className="card-icon">
                <i className="fas fa-user-check"></i>
              </div>
              <h5 className="card-title">Verification Status</h5>
              <span className="status-badge bg-success text-white">Verified</span>
              <p className="card-text mt-2">
                Your account has been successfully verified by the administration.
              </p>
            </div>
          </div>
        </div>

        {/* Supervisor */}
        <div className="col-md-4">
          <div className="card dashboard-card animate__animated animate__fadeIn">
            <div className="card-body">
              <div className="card-icon">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h5 className="card-title">Supervisor</h5>
              <p className="card-text">
                <strong>Dr. Sarah Wilson</strong>
                <br />
                Computer Science Department
                <br />
                <Link to="#">[email&#160;protected]</Link>
              </p>
              <button className="btn btn-card-action">
                <i className="fas fa-comment me-1"></i> Message
              </button>
            </div>
          </div>
        </div>

        {/* Project Group */}
        <div className="col-md-4">
          <div className="card dashboard-card animate__animated animate__fadeInRight">
            <div className="card-body">
              <div className="card-icon">
                <i className="fas fa-users"></i>
              </div>
              <h5 className="card-title">Project Group</h5>
              <p className="card-text">
                <strong>Team Quantum</strong>
                <br />
                Members: Alex, Maria, James, Priya
              </p>
              <Link className="btn btn-card-action text-decoration-none text-dark" to='groupinfoDashboard'>
                <i className="fas fa-arrow-right me-1"></i> 
                View Group
     
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Project Overview & Quick Links */}
      <div className="row mt-4">
        <div className="col-lg-8">
          <div className="card dashboard-card animate__animated animate__fadeInUp">
            <div className="card-body">
              <div className="card-icon">
                <i className="fas fa-project-diagram"></i>
              </div>
              <h5 className="card-title">Project Overview</h5>
              <div className="mt-4">
                <h6>AI-Powered Learning Assistant</h6>
                <div className="progress mb-3" style={{ height: '10px' }}>
                  <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{ width: '65%' }}
                    aria-valuenow="65"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
                <p className="text-muted">65% Complete</p>
                <p className="mt-3">
                  Latest feedback: "Good progress on the core algorithm. Please refine
                  the UI components before next submission."
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card dashboard-card animate__animated animate__fadeInUp">
            <div className="card-body">
              <h5 className="card-title mb-4">Quick Links</h5>
              <Link to="studentprofile" className="text-decoration-none">
                <div className="quick-link">
                  <i className="fas fa-user-cog me-3" style={{ color: 'var(--primary-color)' }}></i>
                  <span>Profile Settings</span>
                </div>
              </Link>
              <Link to="notifications" className="text-decoration-none">
                <div className="quick-link">
                  <i className="fas fa-bell me-3" style={{ color: 'var(--primary-color)' }}></i>
                  <span>Notifications</span>
                </div>
              </Link>
              <Link to="studentchat" className="text-decoration-none">
                <div className="quick-link">
                  <i className="fas fa-comments me-3" style={{ color: 'var(--primary-color)' }}></i>
                  <span>Chat</span>
                </div>
              </Link>
              <Link to="#" className="text-decoration-none">
                <div className="quick-link">
                  <i className="fas fa-question-circle me-3" style={{ color: 'var(--primary-color)' }}></i>
                  <span>Help Center</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;