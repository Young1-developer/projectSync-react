import React,{useState} from 'react'

const Modal = () => {

    // adding deparment logic
        const [formData, setFormData] = useState({
          name: '',
          description: '',
          university: 1, // make this dynamic if needed
        });
      
        const handleChange = (e) => {
          setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
          }));
        };
      
        const handleSubmit = async (e) => {
          e.preventDefault();
      
          try {
            const res = await fetch('https://your-backend-api.com/departments', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(formData),
            });
      
            if (!res.ok) throw new Error('Failed to create department');
      
            const data = await res.json();
            console.log('Department added:', data);
      
            // Optional: reset form or close modal
            setFormData({ name: '', description: '', university: 1 });
            document.getElementById('addDepartmentModalClose').click(); // closes modal if you add id to close button
          } catch (err) {
            console.error(err);
          }
        };

  return (
    <div>

        {/* Add supervisor */}
        <div className="modal fade" id="addSupervisorModal" tabindex="-1">
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title">Add New Supervisor</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <form id="addSupervisorForm">
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Department</label>
                            <select className="form-select" required>
                                <option value="">Select Department</option>
                                <option value="CS">Computer Science</option>
                                <option value="EE">Electrical Engineering</option>
                                <option value="ME">Mechanical Engineering</option>
                            </select>
                        </div>
                    </form>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" form="addSupervisorForm" className="btn btn-primary">Add Supervisor</button>
                </div>
            </div>
        </div>
    </div>



{/* Department section start */}
<div className="modal fade" id="addDepartmentModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add New Department</h5>
            <button
              type="button"
              className="btn-close"
              id="addDepartmentModalClose"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Department Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Department Description</label>
                <input
                  type="text"
                  className="form-control"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3 d-none">
                {/* You can show this if you want to allow changing the university dynamically */}
                <input type="number" name="university" value={formData.university} readOnly />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Department
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
{/* department section end */}


{/* Add new student */}

<div className="modal fade" id="addStudentModal" tabindex="-1">
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title">Add New Student</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <form id="addStudentForm">
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Phone</label>
                            <input type="Number" className="form-control" placeholder='+234 ' required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Username</label>
                            <input type="text" className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input type="password" className="form-control" required />
                        </div>
                      
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-control" required />
                        </div>
                        
                    </form>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" form="addStudentForm" className="btn btn-primary">Add Student</button>
                </div>
            </div>
        </div>
    </div>
{/* 
{/* <!-- Toast Container --> */}
    <div className="toast-container position-fixed bottom-0 end-0 p-3"></div>
    </div>
  )
}

export default Modal