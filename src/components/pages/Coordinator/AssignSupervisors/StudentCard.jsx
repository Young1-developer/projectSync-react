import React from 'react';

const StudentCard = ({
  students,
  showVerifiedOnly,
  onToggleVerified,
  searchQuery,
  onSearchChange,
  selectedStudents,
  onStudentSelect,
  onSelectAll,
  onAssign
}) => {
  const handleSelectAllChange = (e) => {
    onSelectAll(e.target.checked);
  };

  return (
    <div className="card student-card h-100">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0"><i className="bi bi-mortarboard-fill me-2"></i>Select Students</h5>
        <div>
          <span className="badge bg-light text-dark me-2" id="selectedCount">
            {selectedStudents.size} Selected
          </span>
          <div className="form-check form-switch d-inline-block">
            <input
              className="form-check-input"
              type="checkbox"
              id="showVerifiedOnly"
              checked={showVerifiedOnly}
              onChange={onToggleVerified}
            />
            <label className="form-check-label text-white">Verified Only</label>
          </div>
        </div>
      </div>

      <div className="card-body">
        <div className="mb-3 d-flex gap-2">
          <input
            type="text"
            className="form-control"
            id="studentSearch"
            placeholder="Search by name or registration number..."
            value={searchQuery}
            onChange={onSearchChange}
          />
          <button className="btn btn-primary" id="assignButton" onClick={onAssign}>
            <i className="bi bi-link-45deg me-1"></i>Assign
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="selectAll"
                    checked={
                      students.length > 0 &&
                      selectedStudents.size === students.length
                    }
                    onChange={handleSelectAllChange}
                  />
                </th>
                <th>Name</th>
                <th>Reg. Number</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={selectedStudents.has(student.id)}
                      onChange={(e) =>
                        onStudentSelect(student.id, e.target.checked)
                      }
                    />
                  </td>
                  <td>{student.name}</td>
                  <td>{student.regNumber}</td>
                  <td>{student.department}</td>
                  <td>
                    {student.verified ? (
                      <span className="badge bg-success">Verified</span>
                    ) : (
                      <span className="badge bg-secondary">Unverified</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
