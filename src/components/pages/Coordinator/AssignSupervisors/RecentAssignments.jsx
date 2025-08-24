import React from 'react'

const RecentAssignments = ({ selectedSupervisor, selectedStudents, students, onAssign }) => {
  return (
    <div className="card mt-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          <i className="bi bi-clock-history me-2"></i>Recent Assignments
        </h5>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Supervisor</th>
                <th>Assigned Students</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="assignmentsList">
      
  {selectedSupervisor && selectedStudents.size > 0 ? (
    <tr>
      <td>{selectedSupervisor.name}</td>
      <td>
        {[...selectedStudents]
          .map((id) => {
            const student = students.find((s) => s.id === id);
            return student?.name || "Unknown";
          })
          .join(", ")}
      </td>
      <td>{selectedSupervisor.department}</td>
      <td>
        <button className="btn btn-success btn-sm" onClick={onAssign}>
          Assign
        </button>
      </td>
    </tr>
  ) : (
    <tr>
      <td colSpan="4" className="text-center">No recent assignments</td>
    </tr>
  )}
</tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


export default RecentAssignments