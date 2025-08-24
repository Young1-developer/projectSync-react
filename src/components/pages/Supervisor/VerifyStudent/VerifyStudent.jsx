import React, { useEffect, useState } from 'react';
import './VerifyStudent.css'




const studentsData = [
  { id: 1, name: 'John Doe', regNo: '2020/1234', email: 'john.doe@example.com', status: 'pending' },
  { id: 2, name: 'Jane Smith', regNo: '2020/2345', email: 'jane.smith@example.com', status: 'pending' },
  { id: 3, name: 'Alice Johnson', regNo: '2020/3456', email: 'alice.johnson@example.com', status: 'verified' },
  { id: 4, name: 'Bob Wilson', regNo: '2020/4567', email: 'bob.wilson@example.com', status: 'rejected' },
  { id: 5, name: 'Charlie Brown', regNo: '2021/1234', email: 'charlie.brown@example.com', status: 'pending' },
  { id: 6, name: 'David Miller', regNo: '2021/2345', email: 'david.miller@example.com', status: 'verified' },
  { id: 7, name: 'Emma Davis', regNo: '2021/3456', email: 'emma.davis@example.com', status: 'pending' },
  { id: 8, name: 'Frank Moore', regNo: '2021/4567', email: 'frank.moore@example.com', status: 'verified' },
  { id: 9, name: 'Grace Taylor', regNo: '2022/1234', email: 'grace.taylor@example.com', status: 'pending' },
  { id: 10, name: 'Harry Clark', regNo: '2022/2345', email: 'harry.clark@example.com', status: 'rejected' },
  { id: 11, name: 'Ivy Adams', regNo: '2022/3456', email: 'ivy.adams@example.com', status: 'verified' },
  { id: 12, name: 'Jack White', regNo: '2022/4567', email: 'jack.white@example.com', status: 'pending' },
];

const VerifyStudents = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [toastMessage, setToastMessage] = useState('');


  useEffect(() => {
    setStudents(studentsData);
  }, []);

  
  const itemsPerPage = 6;

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (e) => {
    setFilterStatus(e.target.value);
    setCurrentPage(1);
  };

  const filteredStudents = students.filter((s) => {
    console.log('Checking student:', s.name, s.status);
    const matchSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.regNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'all' || s.status === filterStatus;
    return matchSearch && matchStatus;
  });
  
  console.log('Filtered Students:', filteredStudents);

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const renderBadge = (status) => {
    switch (status) {
      case 'pending': return 'bg-warning';
      case 'verified': return 'bg-success';
      case 'rejected': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  const updateStatus = (id, newStatus) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id ? { ...student, status: newStatus } : student
      )
    );
    setToastMessage(`Student has been ${newStatus}`);
    // Optional: Don't reset the filter so user stays in their context
  };
  

  const statusCounts = {
    total: students.length,
    pending: students.filter((s) => s.status === 'pending').length,
    verified: students.filter((s) => s.status === 'verified').length,
    rejected: students.filter((s) => s.status === 'rejected').length,
  };

  const pageNumbers = Array.from({ length: Math.ceil(filteredStudents.length / itemsPerPage) }, (_, i) => i + 1);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Verify Students</h1>
        <div className="d-flex gap-2">
          <span className="badge bg-secondary status-count">Total: {statusCounts.total}</span>
          <span className="badge bg-warning status-count">Pending: {statusCounts.pending}</span>
          <span className="badge bg-success status-count">Verified: {statusCounts.verified}</span>
          <span className="badge bg-danger status-count">Rejected: {statusCounts.rejected}</span>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="searchInput" className="form-label">Search Students</label>
              <input type="text" className="form-control" id="searchInput" value={searchTerm} onChange={handleSearch} placeholder="Search by name or reg no..." />
            </div>
            <div className="col-md-6">
              <label htmlFor="statusFilter" className="form-label">Filter by Status</label>
              <select className="form-select" id="statusFilter" value={filterStatus} onChange={handleFilterChange}>
                <option value="all">All Students</option>
                <option value="pending">Pending</option>
                <option value="verified">Verified</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        { filteredStudents.length === 0 ? (
  <div className="text-center my-4">
    <p>No students match your search and filter criteria.</p>
  </div>
) : paginatedStudents.map((student) => (
          <div key={student.id} className="col-md-6 col-lg-4 fade-in">
            <div className={`card student-card ${student.status}`}>
              <div className="card-body">
                <h5 className="card-title">{student.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{student.regNo}</h6>
                <p className="card-text">{student.email}</p>
                <span className={`badge ${renderBadge(student.status)} status-badge text-uppercase`}>{student.status}</span>
                <div className="mt-3 d-flex gap-2">
                  <button className="btn btn-success btn-sm action-btn" onClick={() => updateStatus(student.id, 'verified')}>
                    <i className="bi bi-check-circle"></i> Verify
                  </button>
                  <button className="btn btn-danger btn-sm action-btn" onClick={() => updateStatus(student.id, 'rejected')}>
                    <i className="bi bi-x-circle"></i> Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center mt-4">
        <ul className="pagination">
          {pageNumbers.map((num) => (
            <li key={num} className={`page-item ${currentPage === num ? 'active' : ''}`}>
              <button className="page-link" onClick={() => setCurrentPage(num)}>{num}</button>
            </li>
          ))}
        </ul>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 11 }}>
          <div className="toast show" role="alert" aria-live="assertive" aria-atomic="true">
            <div className="toast-header">
              <strong className="me-auto">Notification</strong>
              <button type="button" className="btn-close" onClick={() => setToastMessage('')} aria-label="Close"></button>
            </div>
            <div className="toast-body">{toastMessage}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifyStudents;
