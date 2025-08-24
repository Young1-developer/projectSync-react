import React, { useState, useEffect, useCallback } from 'react';

const CoordinatorList = () => {
  const [coordinators, setCoordinators] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [alert, setAlert] = useState(null);

  const [formData, setFormData] = useState({
    user: {
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
    department: '',
  });

  // Reusable alert function
  const showAlert = useCallback((type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  }, []);

  // ✅ Properly declared inside component & stable
  const fetchCoordinators = useCallback(async () => {
    try {
      const res = await fetch('/admin/coordinators/');
      const data = await res.json();
      setCoordinators(data);
    } catch (error) {
      showAlert('danger', 'Failed to fetch coordinators');
    }
  }, [showAlert]);

  const fetchDepartments = useCallback(async () => {
    try {
      const res = await fetch('/admin/departments/');
      const data = await res.json();
      setDepartments(data);
    } catch (error) {
      showAlert('danger', 'Failed to fetch departments');
    }
  }, [showAlert]);

  // ✅ Now these will not cause warnings
  useEffect(() => {
    fetchCoordinators();
    fetchDepartments();
  }, [fetchCoordinators, fetchDepartments]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name in formData.user) {
      setFormData((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          [name]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const resetForm = () => {
    setFormData({
      user: {
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        confirm_password: '',
      },
      department: '',
    });
  };

  const createCoordinator = async () => {
    const { user, department } = formData;

    if (!user.first_name || !user.last_name || !user.email || !user.password || !user.confirm_password || !department) {
      showAlert('danger', 'All fields are required');
      return;
    }

    if (user.password !== user.confirm_password) {
      showAlert('danger', 'Passwords do not match');
      return;
    }

    try {
      await fetch('/admin/coordinators/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      resetForm();
      setShowForm(false);
      fetchCoordinators();
      showAlert('success', 'Coordinator created successfully');
    } catch (error) {
      showAlert('danger', 'Failed to create coordinator');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Coordinators</h2>

      {alert && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
          <button type="button" className="close" onClick={() => setAlert(null)}>
            &times;
          </button>
        </div>
      )}

      <button className="btn btn-primary mb-3" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Coordinator'}
      </button>

      {showForm && (
        <div className="card mb-4">
          <div className="card-header">Add New Coordinator</div>
          <div className="card-body">
            {['first_name', 'last_name', 'email', 'password', 'confirm_password'].map((field, i) => (
              <div className="form-group mb-2" key={i}>
                <input
                  name={field}
                  type={field.includes('password') ? 'password' : field === 'email' ? 'email' : 'text'}
                  placeholder={field.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                  className="form-control"
                  value={formData.user[field]}
                  onChange={handleInputChange}
                />
              </div>
            ))}

            <div className="form-group mb-3">
              <select
                name="department"
                className="form-control"
                value={formData.department}
                onChange={handleInputChange}
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>

            <button className="btn btn-success" onClick={createCoordinator}>
              Save
            </button>
          </div>
        </div>
      )}

      <ul className="list-group">
        {coordinators.map((c, index) => (
          <li key={index} className="list-group-item">
            {c.user?.first_name} {c.user?.last_name} - {c.user?.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CoordinatorList;
