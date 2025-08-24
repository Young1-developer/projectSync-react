import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CoordinatorList from '../../CoordinatorList';
import DepartmentList from '../../DepartmentList';

const DashboardHome = () => {
  const [currentPage, setCurrentPage] = useState('departments');

  const navItemStyle = (page) => ({
    display: 'block',
    padding: '12px 16px',
    textDecoration: 'none',
    color: currentPage === page ? '#fff' : '#333',
    backgroundColor: currentPage === page ? '#007bff' : 'transparent',
    borderRadius: '5px',
    marginBottom: '8px',
    fontWeight: currentPage === page ? '600' : '500',
    transition: 'all 0.2s ease-in-out',
  });

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div
          className="col-md-3 sidebar"
          style={{
            backgroundColor: '#f8f9fa',
            padding: 20,
            height: '100vh',
            position: 'fixed',
            borderRight: '1px solid #ddd',
          }}
        >
          <h3 className="mb-4">Admin Dashboard</h3>
          <nav>
            <Link to="#" style={navItemStyle('departments')} onClick={() => setCurrentPage('departments')}>
              Departments
            </Link>
            <Link to="#" style={navItemStyle('coordinators')} onClick={() => setCurrentPage('coordinators')}>
              Coordinators
            </Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="col-md-9 offset-md-3 main-content" style={{ padding: 20 }}>
          {currentPage === 'departments' && <DepartmentList />}
          {currentPage === 'coordinators' && <CoordinatorList />}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
