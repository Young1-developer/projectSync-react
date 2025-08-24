import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './StudentRegister.css';

const StudentRegister = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    regNumber: '',
    password: '',
    confirmPassword: '',
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.regNumber ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Here, you'd typically send formData to your backend API
    alert(`Account created for ${formData.fullName}`);
  };

  return (
    <div className="register-page">
      <div className="register-overlay">
        <div className="container py-5 mb-5 d-flex justify-content-center align-items-center">
          <div className="row w-100">
            <div className="col-md-6 text-white d-none d-md-block welcome-text">
              <h1 className="display-5 fw-bold">New Student?</h1>
              <p className="lead">Create your account and get started!</p>
              <h3 className="mt-4 fw-light">Welcome to <span className="fw-bold">3H</span> Platform</h3>
            </div>
            <div className="col-md-6">
              <div className="card p-4 shadow register-form">
                <h2 className="text-center mb-4">Student Sign Up</h2>
                <form onSubmit={handleSubmit} encType="multipart/form-data">
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Registration Number</label>
                    <input
                      type="text"
                      className="form-control"
                      name="regNumber"
                      value={formData.regNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Upload Photo</label>
                    <input
                      type="file"
                      className="form-control"
                      name="photo"
                      accept="image/*"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-success w-100">
                    Create Account
                  </button>
                </form>
                <p className="text-center mt-3 text-muted small">
                  Already have an account? <Link to="/loginuniversity">Login here</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentRegister;
