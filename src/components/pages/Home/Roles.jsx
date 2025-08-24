import React from 'react'

const Roles = () => {
  return (
    <div>

<section id="roles" className="py-5 bg-light">
        <div className="container">
            <h2 className="text-center mb-5">User Roles</h2>
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="role-card">
                        <h3>Project Coordinator</h3>
                        <ul className="list-unstyled">
                            <li>Manage supervisors and students</li>
                            <li>Verify student registrations</li>
                            <li>Assign supervisors to projects</li>
                            <li>Monitor overall progress</li>
                        </ul>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="role-card">
                        <h3>Supervisor</h3>
                        <ul className="list-unstyled">
                            <li>Create project groups</li>
                            <li>Verify student assignments</li>
                            <li>Track group progress</li>
                            <li>Provide feedback</li>
                        </ul>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="role-card">
                        <h3>Student</h3>
                        <ul className="list-unstyled">
                            <li>Join project groups</li>
                            <li>Submit assignments</li>
                            <li>Track progress</li>
                            <li>Collaborate with team</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Login Modal  */}
    <div className="modal fade" id="loginModal" tabindex="-1">
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title">Login</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <form id="loginForm">
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-control" required />
                        </div>
                       
                        <button type="submit" className="btn btn-primary w-100">Login</button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    </div>
  )
}

export default Roles