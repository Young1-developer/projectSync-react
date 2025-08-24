import React from 'react';

const ConfirmModal = ({ selectedSupervisor, selectedStudents, students, onConfirm }) => {
  return (
    <div className="modal fade" id="confirmModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Confirm Assignment</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div className="modal-body" id="modalBody">
            {selectedSupervisor ? (
              <>
                <p><strong>Supervisor:</strong> {selectedSupervisor.name}</p>
                <p><strong>Department:</strong> {selectedSupervisor.department}</p>
                <p><strong>Students:</strong></p>
                <ul>
                  {[...selectedStudents].map(id => {
                    const student = students.find(s => s.id === id);
                    return <li key={id}>{student?.name || "Unknown Student"}</li>;
                  })}
                </ul>
              </>
            ) : (
              <p>No supervisor selected.</p>
            )}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button
              type="button"
              className="btn btn-primary"
              id="confirmAssign"
              onClick={onConfirm}
              data-bs-dismiss="modal"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
