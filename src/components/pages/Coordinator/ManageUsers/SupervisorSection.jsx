import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const SupervisorSection = ({ supervisors, removeSupervisor }) => {
  const [searchSupervisor, setSearchSupervisor] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')

  const handleSupervisorSearch = (e) => {
    setSearchSupervisor(e.target.value)
  }

  const handleDepartmentFilter = (e) => {
    setSelectedDepartment(e.target.value)
  }

  const filteredSupervisors = supervisors.filter((supervisor) => {
    const matchesSearch =
      supervisor.name.toLowerCase().includes(searchSupervisor.toLowerCase()) ||
      supervisor.email.toLowerCase().includes(searchSupervisor.toLowerCase()) ||
      supervisor.department.toLowerCase().includes(searchSupervisor.toLowerCase())

    const matchesDepartment =
      selectedDepartment === '' || supervisor.department === selectedDepartment

    return matchesSearch && matchesDepartment
  })

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white py-3">
        <div className="row align-items-center">
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-search"></i></span>
              <input
                type="text"
                className="form-control"
                id="supervisorSearch"
                onChange={handleSupervisorSearch}
                placeholder="Search supervisors..."
              />
            </div>
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              id="departmentFilter"
              onChange={handleDepartmentFilter}
              value={selectedDepartment}
            >
              <option value="">All Departments</option>
              <option value="CS">Computer Science</option>
              <option value="EE">Electrical Engineering</option>
              <option value="ME">Mechanical Engineering</option>
              {/* Add more departments as needed */}
            </select>
          </div>
          <div className="col-md-5 text-md-end">
            <button className="btn btn-success btn-sm m-2" data-bs-toggle="modal" data-bs-target="#addSupervisorModal">
              <i className="bi bi-plus-lg"></i> Add Supervisor
            </button>
            <button className="btn btn-success btn-sm" data-bs-toggle="modal" data-bs-target="#addDepartmentModal">
              <i className="bi bi-plus-lg"></i> Add Department
            </button>
            <button className="btn btn-outline-secondary" id="exportSupervisors">
              <i className="bi bi-download"></i> Export CSV
            </button>
          </div>
        </div>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0" id="supervisorsTable">
            <thead className="table-light">
              <tr>
                <th><input type="checkbox" className="form-check-input" id="selectAllSupervisors" /></th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Assigned Students</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSupervisors.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">No supervisors available</td>
                </tr>
              ) : (
                filteredSupervisors.map((sup) => (
                  <tr key={sup.id}>
                    <td><input type="checkbox" className="form-check-input" /></td>
                    <td>{sup.name}</td>
                    <td>{sup.email}</td>
                    <td>{sup.department}</td>
                    <td>{sup.assignedStudents}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeSupervisor(sup.id)}
                      >
                        Remove
                      </button>
                      <Link
                        className="btn btn-dark ms-2 btn-sm"
                        to={`update-supervisor/${sup.id}`}
                      >
                        Update
                      </Link>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SupervisorSection
