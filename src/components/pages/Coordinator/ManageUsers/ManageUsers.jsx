import React, { useState } from 'react';
import './ManageUsers.css'
import SupervisorSection from './SupervisorSection';
import StudentSection from './StudentSection';
import Modal from './Modal';

const ManageUsers = () => {
  const [supervisors, setSupervisors] = useState([
    { id: 1, name: 'Dr. John Smith', email: 'john.smith@uni.edu', department: 'CS', assignedStudents: 5 },
    { id: 2, name: 'Prof. Sarah Wilson', email: 'sarah.wilson@uni.edu', department: 'EE', assignedStudents: 3 }
  ]);

  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Brown', regNumber: 'CS2021001', email: 'alice@uni.edu', status: 'verified', supervisor: 'Dr. John Smith' },
    { id: 2, name: 'Bob Johnson', regNumber: 'EE2021002', email: 'bob@uni.edu', status: 'unverified', supervisor: 'Prof. Sarah Wilson' }
  ]);

  const removeSupervisor = (id) => {
    if (window.confirm('Are you sure you want to remove this supervisor?')) {
      const updated = supervisors.filter(sup => sup.id !== id);
      setSupervisors(updated);
      showToast('Supervisor removed successfully!', 'success');
    }
  };

  const removeStudent = (id) => {
    if (window.confirm('Are you sure you want to remove this student?')) {
      const updated = students.filter(stu => stu.id !== id);
      setStudents(updated);
      showToast('Student removed successfully!', 'success');
    }
  };

  const showToast = (message, type = 'info') => {
    const toastContainer = document.querySelector('.toast-container');
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-bg-${type} border-0 show`;
    toast.role = 'alert';
    toast.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Manage Supervisors & Students</h2>

      <ul className="nav nav-tabs mb-4" id="myTab" role="tablist">
        <li className="nav-item" role="presentation">
          <button className="nav-link active" id="supervisors-tab" data-bs-toggle="tab" data-bs-target="#supervisors" type="button">
            <i className="bi bi-people-fill"></i> Supervisors
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link" id="students-tab" data-bs-toggle="tab" data-bs-target="#students" type="button">
            <i className="bi bi-mortarboard-fill"></i> Students
          </button>
        </li>
      </ul>

      <div className="tab-content" id="myTabContent">
        <div className="tab-pane fade show active" id="supervisors">
          <SupervisorSection
            supervisors={supervisors}
            setSupervisors={setSupervisors}
            removeSupervisor={removeSupervisor}
            showToast={showToast}
          />
        </div>
        <div className="tab-pane fade" id="students">
          <StudentSection
            students={students}
            setStudents={setStudents}
            removeStudent={removeStudent}
            showToast={showToast}
          />
        </div>
      </div>

      <div className="toast-container position-fixed bottom-0 end-0 p-3"></div>
      <Modal />
    </div>
  );
};

export default ManageUsers;
