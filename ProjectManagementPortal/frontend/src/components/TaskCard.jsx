function TaskCard({ task, onComplete, onDeleteInit }) {
  // Format Date beautifully
  const formatDate = (dateStr) => {
    if (!dateStr) return "Unknown Date";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // Determine Badge class based on status
  const getBadgeDetails = (status) => {
    switch (status) {
      case "Completed":
        return {
          className: "bg-completed-light",
          label: "Completed",
          icon: "check-circle-fill"
        };
      case "In Progress":
        return {
          className: "bg-inprogress-light",
          label: "In Progress",
          icon: "arrow-repeat"
        };
      default: // Pending
        return {
          className: "bg-pending-light",
          label: "Pending",
          icon: "clock-history"
        };
    }
  };

  const badge = getBadgeDetails(task.status);

  return (
    <div className="col-12 col-md-6 col-lg-4 animate-fade-in-up">
      <div className="card h-100 shadow-sm card-hover-lift" style={{ borderRadius: "var(--radius-lg)" }}>
        <div className="card-body d-flex flex-column p-4">
          
          {/* Header: Title and Status badge */}
          <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
            <h5 className="card-title fw-bold mb-0 text-truncate-2" title={task.title} style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem" }}>
              {task.title}
            </h5>
            <span className={`badge badge-custom d-flex align-items-center gap-1 ${badge.className}`}>
              <i className={`bi bi-${badge.icon}`}></i> {badge.label}
            </span>
          </div>

          {/* Body: Description */}
          <p className="card-text text-secondary mb-4 flex-grow-1 text-truncate-3" style={{ fontSize: "0.92rem", minHeight: "60px" }}>
            {task.description || <em className="text-muted">No description provided.</em>}
          </p>

          {/* Footer: Date and Action Buttons */}
          <div className="mt-auto border-top pt-3">
            <div className="d-flex align-items-center text-muted mb-3" style={{ fontSize: "0.8rem" }}>
              <i className="bi bi-calendar3 me-2"></i>
              <span>Created: {formatDate(task.created_at)}</span>
            </div>

            <div className="d-flex gap-2">
              {task.status !== "Completed" && (
                <button
                  type="button"
                  className="btn btn-success btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1"
                  onClick={() => onComplete(task.id)}
                >
                  <i className="bi bi-check-lg"></i> Complete
                </button>
              )}
              
              <button
                type="button"
                className="btn btn-outline-danger btn-sm d-inline-flex align-items-center justify-content-center gap-1"
                onClick={() => onDeleteInit(task)}
                style={{ minWidth: task.status === "Completed" ? "100%" : "auto" }}
              >
                <i className="bi bi-trash"></i> Delete
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default TaskCard;
