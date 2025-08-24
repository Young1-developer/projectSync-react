import React from 'react';

const SupervisorCard = ({
  supervisors,
  selectedSupervisor,
  onSelectSupervisor,
  departmentFilter,
  onDepartmentFilterChange,
  searchQuery,
  onSearchChange
}) => {
  // Optional: Filter logic could be passed from parent or done here
  const filteredSupervisors = supervisors.filter((supervisor) => {
    const matchesDepartment =
      departmentFilter === '' || supervisor.department === departmentFilter;
    const matchesSearch =
      supervisor.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  return (
    <div>
      <div className="card supervisor-card h-100">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">
            <i className="bi bi-person-badge me-2"></i>Select Supervisor
          </h5>
        </div>
        <div className="card-body">
          {/* Search Input */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              id="supervisorSearch"
              placeholder="Search supervisors..."
              value={searchQuery}
              onChange={onSearchChange}
            />
          </div>

          {/* Department Filter */}
          <div className="mb-3">
            <select
              className="form-select"
              id="departmentFilter"
              value={departmentFilter}
              onChange={onDepartmentFilterChange}
            >
              <option value="">All Departments</option>
              <option value="CS">Computer Science</option>
              <option value="EE">Electrical Engineering</option>
              <option value="ME">Mechanical Engineering</option>
            </select>
          </div>

          {/* Supervisor List */}
          <div className="supervisor-list" id="supervisorList">
            {filteredSupervisors.length === 0 ? (
              <p className="text-muted">No supervisors found.</p>
            ) : (
              filteredSupervisors.map((supervisor) => (
                <div
                  key={supervisor.id}
                  className={`card mb-2 ${
                    selectedSupervisor?.id === supervisor.id ? 'border border-primary shadow-sm'
 : ''
                  }`}
                  onClick={() => onSelectSupervisor(supervisor.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="card-body p-2">
                    <h6 className="mb-0">{supervisor.name}</h6>
                    <small className="text-muted">
                      {supervisor.department}
                    </small>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorCard;
