// remove useCallback from import
import React, { useState, useEffect } from 'react';

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [alert, setAlert] = useState(null);

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4000);
  };

  const fetchDepartments = async () => {
    try {
      const res = await fetch('/admin/departments/');
      const data = await res.json();
      setDepartments(data);
    } catch (error) {
      showAlert('danger', 'Failed to fetch departments');
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const createDepartment = async () => {
    if (!name.trim()) {
      return showAlert('danger', 'Department name is required');
    }

    try {
      const res = await fetch('/admin/departments/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Failed to create department');
      }

      setName('');
      setShowModal(false);
      fetchDepartments();
      showAlert('success', 'Department created successfully');
    } catch (error) {
      showAlert('danger', error.message || 'Failed to create department');
    }
  };

  const updateDepartment = async (id, newName) => {
    if (!newName.trim()) return showAlert('danger', 'Department name is required');

    try {
      await fetch(`/admin/departments/${id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName.trim() }),
      });
      fetchDepartments();
      showAlert('success', 'Department updated successfully');
    } catch (error) {
      showAlert('danger', 'Failed to update department');
    }
  };

  const deleteDepartment = async (id) => {
    try {
      await fetch(`/admin/departments/${id}/`, { method: 'DELETE' });
      fetchDepartments();
      showAlert('success', 'Department deleted successfully');
    } catch (error) {
      showAlert('danger', 'Failed to delete department');
    }
  };

  // rest of your component remains unchanged...

  return (
    <div>
      <h2>Departments</h2>

      {alert && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
          <button type="button" className="close" onClick={() => setAlert(null)}>
            &times;
          </button>
        </div>
      )}

      <button className="btn btn-primary mb-3" onClick={() => setShowModal(true)}>
        Add Department
      </button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th style={{ width: 150 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td>
                <input
                  className="form-control"
                  value={dept.name}
                  onChange={(e) =>
                    setDepartments((prev) =>
                      prev.map((d) => (d.id === dept.id ? { ...d, name: e.target.value } : d))
                    )
                  }
                />
              </td>
              <td>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => updateDepartment(dept.id, dept.name)}
                >
                  Save
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteDepartment(dept.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <>
          <div className="modal fade show" style={{ display: 'block' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add New Department</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
                </div>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Department Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={createDepartment}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* backdrop */}
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
};

export default DepartmentList;
