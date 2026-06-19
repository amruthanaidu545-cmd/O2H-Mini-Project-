import { Link } from "react-router-dom";

function EmptyState() {
  return (
    <div className="text-center py-5 animate-fade-in">
      <div className="mb-4">
        {/* Modern Vector SVG illustration representing empty/tasks checklist */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="180"
          height="180"
          viewBox="0 0 200 200"
          className="mx-auto"
          style={{ opacity: 0.85 }}
        >
          {/* Background circle */}
          <circle cx="100" cy="100" r="80" fill="#f1f5f9" />
          
          {/* Card board */}
          <rect x="65" y="45" width="70" height="95" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
          
          {/* Clipboard clip */}
          <rect x="85" y="38" width="30" height="12" rx="4" fill="#64748b" />
          
          {/* Checkboxes and lines */}
          <rect x="78" y="65" width="12" height="12" rx="3" fill="#e2e8f0" />
          <line x1="98" y1="71" x2="122" y2="71" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          
          <rect x="78" y="85" width="12" height="12" rx="3" fill="#e2e8f0" />
          <line x1="98" y1="91" x2="122" y2="91" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          
          <rect x="78" y="105" width="12" height="12" rx="3" fill="#e2e8f0" />
          <line x1="98" y1="111" x2="122" y2="111" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          
          {/* Floating plus circle */}
          <circle cx="130" cy="130" r="22" fill="#2563eb" />
          <path d="M130 119v22M119 130h22" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
      
      <h3 className="fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>No Tasks Available</h3>
      <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '380px' }}>
        Create your first task to start organizing your projects and tracking your daily operations.
      </p>
      
      <Link to="/add-task" className="btn btn-primary d-inline-flex align-items-center gap-2 px-4 shadow-sm">
        <i className="bi bi-plus-circle"></i> Create Your First Task
      </Link>
    </div>
  );
}

export default EmptyState;
