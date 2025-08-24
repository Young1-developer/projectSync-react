import React from 'react'
import groups from './GroupsData'


const GroupCard = () => {

    function getStatusBadgeClass(status) {
        switch(status) {
            case 'active': return 'bg-success';
            case 'inactive': return 'bg-warning text-dark';
            case 'completed': return 'bg-info';
            default: return 'bg-secondary';
        }
    }

    function getStudentStatusBadgeClass(status) {
        switch(status) {
            case 'active': return 'text-bg-success';
            case 'inactive': return 'text-bg-warning';
            case 'completed': return 'text-bg-info';
            default: return 'text-bg-secondary';
        }
    }

    function formatDate(dateStr) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateStr).toLocaleDateString(undefined, options);
    }


const groupdata = groups.map(group => (
    <div className='card mb-3 card-group-item fade-in'>
    <div class="card-header d-flex justify-content-between align-items-center">
    <h5 class="mb-0">{group.name || 'Group #' + group.id}</h5>
    <div class="d-flex">
        <span class={`badge ${getStatusBadgeClass(group.status)} rounded-pill badge-status me-2`}>
            {group.status.charAt(0).toUpperCase() + group.status.slice(1)}
        </span>
        <button class={`btn btn-sm btn-outline-secondary me-2 edit-group-btn" data-group-id="${group.id}`}>
            <i class="bi bi-pencil"></i> Edit
        </button>
        <button class={`btn btn-sm btn-outline-primary view-group-btn`} data-group-id={`${group.id}`}>
            <i class="bi bi-people"></i> View
        </button>
    </div>
</div>
<div class="card-body">
    {group.project ? <p class="mb-3"><strong>Project:</strong> {group.project}</p> : ''}
    <p class="mb-2"><strong>Supervisor:</strong> {group.supervisor}</p>
    <p class="mb-3 text-muted"><small>Created: {formatDate(group.createdAt)}</small></p>
    
    <div class="student-list">
        <h6 class="fw-bold mb-2">Students ({group.students.length})</h6>
        {group.students.map(student => 
            <div class="student-item p-2 mb-2 rounded">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <span class="fw-bold">{student.name}</span>
                        <span class="text-muted ms-2">{student.regNo}</span>
                    </div>
                    <span class={`badge ${getStudentStatusBadgeClass(student.status)}`}>
                        ${student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                    </span>
                </div>
            </div>
        )}
    </div>
</div>

</div>
))    
  return (
   <div>
    {groupdata}
   </div>
  )
}

export default GroupCard