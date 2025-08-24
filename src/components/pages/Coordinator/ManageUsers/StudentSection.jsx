import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const StudentSection = ({ students, removeStudent }) => {
  const [searchStudent, setSearchStudent] = useState('')
  const [statusFilter, setStatusFilter] = useState('all') // all | verified | unverified

  const handleStudentSearch = (e) => {
    setSearchStudent(e.target.value)
  }

  const handleStatusChange = (e) => {
    setStatusFilter(e.target.value)
  }

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
      student.regNumber.toLowerCase().includes(searchStudent.toLowerCase()) ||
      student.email.toLowerCase().includes(searchStudent.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || student.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white py-3">
        <div className="row align-items-center">
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                id="studentSearch"
                onChange={handleStudentSearch}
                placeholder="Search students..."
              />
            </div>
          </div>

          <div className="col-md-3">
            <div className="btn-group" role="group">
              <input
                type="radio"
                className="btn-check"
                name="statusFilter"
                id="allStudents"
                value="all"
                checked={statusFilter === 'all'}
                onChange={handleStatusChange}
              />
              <label className="btn btn-outline-primary" htmlFor="allStudents">
                All
              </label>

              <input
                type="radio"
                className="btn-check"
                name="statusFilter"
                id="verifiedStudents"
                value="verified"
                checked={statusFilter === 'verified'}
                onChange={handleStatusChange}
              />
              <label className="btn btn-outline-primary" htmlFor="verifiedStudents">
                Verified
              </label>

              <input
                type="radio"
                className="btn-check"
                name="statusFilter"
                id="unverifiedStudents"
                value="unverified"
                checked={statusFilter === 'unverified'}
                onChange={handleStatusChange}
              />
              <label className="btn btn-outline-primary" htmlFor="unverifiedStudents">
                Unverified
              </label>
            </div>
          </div>

          <div className="col-md-5 text-md-end">
            <button
              className="btn btn-success btn-sm me-2"
              data-bs-toggle="modal"
              data-bs-target="#addStudentModal"
            >
              <i className="bi bi-plus-lg"></i> Add Student
            </button>
            <button className="btn btn-outline-secondary" id="exportStudents">
              <i className="bi bi-download"></i> Export CSV
            </button>
          </div>
        </div>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0" id="studentsTable">
            <thead className="table-light">
              <tr>
                <th>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="selectAllStudents"
                  />
                </th>
                <th>Name</th>
                <th>Reg Number</th>
                <th>Email</th>
                <th>Status</th>
                <th>Supervisor</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center">
                    No students found
                  </td>
                </tr>
              ) : (
                filteredStudents.map((stu) => (
                  <tr key={stu.id}>
                    <td>
                      <input type="checkbox" className="form-check-input" />
                    </td>
                    <td>{stu.name}</td>
                    <td>{stu.regNumber}</td>
                    <td>{stu.email}</td>
                    <td>
                      <span
                        className={`badge bg-${
                          stu.status === 'verified' ? 'success' : 'warning'
                        }`}
                      >
                        {stu.status}
                      </span>
                    </td>
                    <td>{stu.supervisor}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeStudent(stu.id)}
                      >
                        Remove
                      </button>
                      <Link
                        className="btn btn-dark ms-2 btn-sm"
                        to={`update-student/${stu.id}`}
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

export default StudentSection
