import React from 'react'

const SuccessToast = () => {
  return (
<div className="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="successToast" className="toast" role="alert">
            <div className="toast-header bg-success text-white">
                <i className="bi bi-check-circle me-2"></i>
                <strong className="me-auto">Success</strong>
                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="toast"></button>
            </div>
            <div className="toast-body">
                Assignment completed successfully!
            </div>
        </div>
    </div>
  )
}

export default SuccessToast