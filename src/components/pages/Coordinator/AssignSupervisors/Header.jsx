import React from 'react'

const Header = ({exportCSV}) => {
  return (
    <div class="d-flex justify-content-between align-items-center mb-4">
    <h2><i class="bi bi-people-fill me-2"></i>Assign Supervisor to Students</h2>
    <button class="btn btn-outline-success" onclick={()=> exportCSV()}>
        <i class="bi bi-download me-1"></i>Export CSV
    </button>
</div>
  )
}

export default Header