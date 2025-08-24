import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';

const StudentProfileSettings = () => {
  const [formData, setFormData] = useState({
    fullName: 'John Doe',
    email: 'john.doe@university.edu',
    regNumber: 'REG20230001',
    department: 'Computer Science',
    profilePhoto: 'https://via.placeholder.com/100',
    newPassword: '',
    confirmPassword: ''
  });

  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const photoUploadRef = useRef(null);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({ ...prev, profilePhoto: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.newPassword || formData.confirmPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        showAlert('Passwords do not match!', 'danger');
        return;
      }
      if (formData.newPassword.length < 8) {
        showAlert('Password must be at least 8 characters', 'danger');
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showAlert('Profile updated successfully!', 'success');
    }, 1500);
  };

  return (
    <div className="container py-5">

<nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
  <div className="container">
    <span className="navbar-brand">🎓 Student Portal</span>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link to="/student" className="btn btn-outline-light">
            ⬅ Back to Dashboard
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>


      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow animate__animated animate__fadeIn">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Student Profile Settings</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <h5 className="text-primary mb-3">Personal Information</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="fullName" className="form-label">Full Name</label>
                      <input type="text" className="form-control" id="fullName" value={formData.fullName} onChange={handleInputChange} required />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">Email Address</label>
                      <input type="email" className="form-control" id="email" value={formData.email} readOnly />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="regNumber" className="form-label">Registration Number</label>
                      <input type="text" className="form-control" id="regNumber" value={formData.regNumber} readOnly />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="department" className="form-label">Department</label>
                      <select className="form-select" id="department" value={formData.department} disabled>
                        <option>Computer Science</option>
                        <option>Electrical Engineering</option>
                        <option>Mechanical Engineering</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="text-primary mb-3">Profile Photo</h5>
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle overflow-hidden me-4" style={{ width: 100, height: 100 }}>
                      <img src={formData.profilePhoto} alt="Profile" className="w-100 h-100 object-fit-cover" />
                    </div>
                    <div>
                      <input
                        type="file"
                        className="form-control"
                        ref={photoUploadRef}
                        accept="image/*"
                        onChange={handlePhotoChange}
                        style={{ display: 'none' }}
                      />
                      <button type="button" className="btn btn-outline-primary" onClick={() => photoUploadRef.current.click()}>
                        Change Photo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="text-primary mb-3">Change Password</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="newPassword" className="form-label">New Password</label>
                      <input type="password" className="form-control" id="newPassword" value={formData.newPassword} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                      <input type="password" className="form-control" id="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} />
                    </div>
                  </div>
                </div>

                {alert && (
                  <div className={`alert alert-${alert.type} show`}>
                    {alert.message}
                  </div>
                )}

                <div className="text-end mt-4">
                  <button type="button" className="btn btn-secondary me-2">Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    <span className="me-2">Save Changes</span>
                    {loading && <span className="spinner-border spinner-border-sm"></span>}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileSettings;