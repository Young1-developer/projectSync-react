import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }
    alert(`Login attempt by ${email}`);
    // Later: Send this data to your backend
  };

  return (
    <div className="login-page">
      <div className="login-overlay">
        <div className="container h-100 d-flex justify-content-center align-items-center">
          <div className="row w-100">
            <div className="col-md-6 text-white d-none d-md-block welcome-text">
              <h1 className="display-4 fw-bold">Welcome Back</h1>
              <p className="lead">New or returning user? Log in below.</p>
              <h3 className="mt-4 fw-light">Powered by <span className="fw-bold">3H</span></h3>
            </div>
            <div className="col-md-6">
              <div className="card p-4 shadow login-form">
                <h2 className="text-center mb-4">Login</h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="coordinator@student.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Login</button>
                </form>
                <p className="text-center mt-3 text-muted small">As a student Don't have an account yet? create it 
                   <span> <Link to='/studentregister' >here</Link></span> 
                </p>
                <p className="text-center mt-3 text-muted small">Need help? Contact 3H Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
