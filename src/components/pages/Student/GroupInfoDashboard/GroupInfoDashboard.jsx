import React, { useEffect, useState } from 'react';
import './groupStyles.css';


const GroupInfoDashboard = () => {
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const groupData = {
        name: 'Advanced Web Development',
        id: 'CS-101-2023',
        supervisor: 'Dr. Sarah Johnson (s.johnson@university.edu)',
        topic: 'Real-time Collaborative Code Editor',
        members: [
          { regNumber: 'CS20001', email: 'john.doe@student.edu' },
          { regNumber: 'CS20013', email: 'jane.smith@student.edu' },
          { regNumber: 'CS20045', email: 'alex.wong@student.edu' }
        ]
      };

      setGroup(groupData);
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <div className="container py-5">
      <div className="container mt-4">
        <a href="/student" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i> Back to Dashboard
        </a>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card group-card mb-4">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">Group Information</h2>
            </div>
            <div className="card-body">
              <div className="mb-4">
                <h3 className="card-title">
                  {loading ? <div className="shimmer" style={{ width: '50%' }} /> : group.name}
                </h3>
                <h6 className="text-muted">
                  Group ID: {loading ? <span className="shimmer" style={{ width: '100px' }} /> : group.id}
                </h6>
              </div>
              <div className="mb-4">
                <h4>Supervisor</h4>
                {loading ? <div className="shimmer" style={{ height: '30px' }} /> : <p>{group.supervisor}</p>}
              </div>
              <div className="mb-4">
                <h4>Project Topic</h4>
                {loading ? <div className="shimmer" style={{ height: '30px' }} /> : <p>{group.topic}</p>}
              </div>
            </div>
          </div>

          <div className="card group-card">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Group Members</h4>
            </div>
            <div className="card-body">
              <ul className="list-group">
                {loading
                  ? Array(3)
                      .fill()
                      .map((_, idx) => (
                        <li
                          key={idx}
                          className="list-group-item member-item shimmer"
                          style={{ height: '58px', marginTop: idx ? '0.5rem' : 0 }}
                        ></li>
                      ))
                  : group.members.map((member, index) => (
                      <li key={index} className="list-group-item member-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <strong>{member.regNumber}</strong>
                            <div className="text-muted small">{member.email}</div>
                          </div>
                        </div>
                      </li>
                    ))}
              </ul>
            </div>
          </div>

          <div className="d-grid gap-2 mt-4">
            <button
              className="btn btn-success btn-lg"
              disabled={loading}
              onClick={() => !loading && alert('Redirecting to group chat...')}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Loading Group Chat
                </>
              ) : (
                <>
                  Go to Group Chat <i className="bi bi-chat-dots ms-2"></i>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupInfoDashboard;
