
import React, { useState } from 'react';
import { Modal, Button, Badge } from 'react-bootstrap';
import './ManageGroup.css'
import groupElement from './GroupsData';


const ManageGroup = () => {
  const initialGroups = groupElement;
  

  const [groups, setGroups] = useState(initialGroups);
  const [showModal, setShowModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [newGroup, setNewGroup] = useState({ name: '', project: '', students: [] });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [toastMsg, setToastMsg] = useState('')

  const studentsList = [
    { id: 1, name: "Ali Khan", regNo: "REG123", status: "active" },
    { id: 2, name: "Sara Ahmed", regNo: "REG124", status: "active" },
    { id: 3, name: "Usama Malik", regNo: "REG125", status: "active" },
    { id: 4, name: "Hassan Raza", regNo: "REG126", status: "active" },
    { id: 5, name: "Fatima Sheikh", regNo: "REG127", status: "active" },
    { id: 6, name: "Omar Farooq", regNo: "REG128", status: "inactive" },
    { id: 7, name: "Zainab Ali", regNo: "REG129", status: "inactive" }
  ]


  // Handle creating or editing group
  const handleSaveGroup = () => {
    if (editingGroup) {
      // Edit group logic
      setGroups(groups.map(group =>
        group.id === editingGroup.id ? { ...group, ...newGroup } : group
      ));
    } else {
      // Create new group logic
      const newGroupData = { ...newGroup, id: Date.now(), createdAt: new Date().toISOString() };
      setGroups([...groups, newGroupData]);
    }
    setShowModal(false);
  };

  // Handle editing group
  const handleEditGroup = (groupId) => {
    const groupToEdit = groups.find(group => group.id === groupId);
    setEditingGroup(groupToEdit);
    setNewGroup(groupToEdit);
    setShowModal(true);
  };

  // Handle deleting group
  const handleDeleteGroup = () => {
    if (!editingGroup) return;
    const updated = groups.filter(group => group.id !== editingGroup.id);
    setGroups(updated);
    setEditingGroup(null);
    setShowModal(false);
  };
  

  // Filter groups by status
  const filteredGroups = groups.filter(group => {
    if (statusFilter === 'all') return true;
    return group.status === statusFilter;
  }).filter(group => {
    return group.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="container py-4">
      <header className="mb-4">
        <h1 className="h2 fw-bold text-primary">Manage Groups</h1>
        <p className="text-muted">View and manage all student groups under your supervision</p>
      </header>

      <div className="row mb-4">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search groups by name, student, or status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select className="form-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Groups</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        
      </div>

      <div className="row">
      <div class="col-12">
            <div class="card shadow mb-4">
                <div class="card-header py-3 d-flex justify-content-between align-items-center">
                     <h6 class="m-0 fw-bold text-primary">Your Groups</h6>
                    <span class="badge bg-primary rounded-pill" id="groupCount">{groups.length} groups</span>
                </div>                 
            </div>
        </div>
        {filteredGroups.map(group => (
            
          <div className="col-12 mb-3" key={group.id}>
            
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5>{group.name}</h5>
                <div>
                  <Badge bg={getStatusBadge(group.status)}>{group.status}</Badge>
                  <Button variant="secondary" className='m-2' size="sm" onClick={() => handleEditGroup(group.id)}>
                    Edit
                  </Button>
                  {editingGroup && (
                 <Button variant="danger" onClick={handleDeleteGroup}>Delete Group</Button>
                  )}

                </div>
              </div>
              <div className="card-body">
                <h6>{group.project}</h6>
                <p><strong>Supervisor:</strong> {group.supervisor}</p>
                <p><small>Created: {new Date(group.createdAt).toLocaleDateString()}</small></p>
                <div>
                  <h6>Students:</h6>

                  <ul>
                  {group.students.map(student => (
                    <li key={student.id}>
                      {student.name} ({student.regNo})
                    </li>
                  ))}
                </ul>
                </div>
                
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button variant="primary" onClick={() => setShowModal(true)} className="fixed-bottom right-2">
        Create Group
      </Button>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingGroup ? 'Edit Group' : 'Create New Group'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <form>
  <div className="mb-3">
    <label htmlFor="groupName" className="form-label">Group Name</label>
    <input
      type="text"
      className="form-control"
      id="groupName"
      value={newGroup.name}
      onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
    />
  </div>
  <div className="mb-3">
    <label htmlFor="projectTitle" className="form-label">Project Title</label>
    <input
      type="text"
      className="form-control"
      id="projectTitle"
      value={newGroup.project}
      onChange={(e) => setNewGroup({ ...newGroup, project: e.target.value })}
    />
  </div>
  <div className="mb-3">
    <label className="form-label">Add Students</label>
    <div className="form-check">
    {(() => {
  // Step 1: Students already assigned to other groups (excluding the one being edited)
  const assignedStudentIds = new Set(
    groups
      .filter(group => group.id !== editingGroup?.id)
      .flatMap(group => group.students)
  );

  // Step 2: Students currently in the group we're editing (if any)
  const currentlyEditingGroupStudents = editingGroup?.students || [];

  // Step 3: Render student list with correct checkbox states
  return studentsList.map(student => {
    const isAssignedToAnotherGroup = assignedStudentIds.has(student.id);
    const isInCurrentGroup = currentlyEditingGroupStudents.includes(student.id);
    const isChecked = newGroup.students.includes(student.id);

    return (
      <div key={student.id} className="mb-2">
        <input
          type="checkbox"
          className="form-check-input me-2"
          id={`student-${student.id}`}
          checked={isChecked}
          disabled={isAssignedToAnotherGroup && !isInCurrentGroup}
          onChange={(e) => {
            if (isAssignedToAnotherGroup && !isInCurrentGroup) {
              setToastMsg(`${student.name} is already assigned to another group.`);
              return;
            }

            const updatedStudents = e.target.checked
              ? [...newGroup.students, student.id]
              : newGroup.students.filter(id => id !== student.id);
            setNewGroup({ ...newGroup, students: updatedStudents });
          }}
        />
        <label htmlFor={`student-${student.id}`} className="form-check-label">
          {student.name} ({student.regNo})
          {isAssignedToAnotherGroup && !isInCurrentGroup && (
            <span className="text-muted"> – already in a group</span>
          )}
        </label>
      </div>
    );
  });
})()}

    </div>
  </div>
</form>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="danger" onClick={handleDeleteGroup}>Delete Group</Button>
          <Button variant="primary" onClick={handleSaveGroup}>{editingGroup ? 'Save Changes' : 'Create Group'}</Button>
        </Modal.Footer>
      </Modal>



      {toastMsg && (
  <div className="alert alert-warning alert-dismissible fade show mt-3" role="alert">
    {toastMsg}
    <button
      type="button"
      className="btn-close"
      onClick={() => setToastMsg('')}
    ></button>
  </div>
)}

    </div>
  );
};

// Helper function to determine badge color based on status
const getStatusBadge = (status) => {
  switch (status) {
    case 'active': return 'success';
    case 'inactive': return 'warning';
    case 'completed': return 'info';
    default: return 'secondary';
  }
};

export default ManageGroup;
