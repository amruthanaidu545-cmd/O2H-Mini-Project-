function DeleteConfirmModal({ isOpen, onConfirm, onCancel, taskTitle }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="modal-backdrop-custom" onClick={onCancel}></div>

      {/* Modal dialog */}
      <div className="modal-custom p-4">
        <div className="text-center">
          <div 
            className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
            style={{ 
              width: '60px', 
              height: '60px', 
              backgroundColor: 'rgba(239, 68, 68, 0.1)', 
              color: '#ef4444' 
            }}
          >
            <i className="bi bi-exclamation-triangle-fill" style={{ fontSize: '1.8rem' }}></i>
          </div>
          
          <h4 className="fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Delete Task?</h4>
          <p className="text-muted mb-4 small px-3">
            Are you sure you want to delete task <strong style={{ color: 'var(--text-primary)' }}>"{taskTitle}"</strong>? This action is permanent and cannot be undone.
          </p>

          <div className="d-flex gap-3 justify-content-center">
            <button 
              type="button" 
              className="btn btn-light px-4"
              onClick={onCancel}
              style={{ minWidth: '110px' }}
            >
              Cancel
            </button>
            <button 
              type="button" 
              className="btn btn-danger px-4"
              onClick={onConfirm}
              style={{ minWidth: '110px' }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default DeleteConfirmModal;
