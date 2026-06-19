import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function AddTask() {
  const navigate = useNavigate();
  
  // Form values
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  
  // Validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const validateForm = () => {
    const tempErrors = {};
    
    if (!title.trim()) {
      tempErrors.title = "Task Title is required.";
    } else if (title.trim().length > 100) {
      tempErrors.title = "Task Title cannot exceed 100 characters.";
    }
    
    if (!description.trim()) {
      tempErrors.description = "Task Description is required.";
    } else if (description.trim().length < 20) {
      tempErrors.description = "Description must be at least 20 characters (for hiring assessment quality).";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await API.post("/tasks", {
        title: title.trim(),
        description: description.trim(),
        status,
      });

      setShowSuccess(true);
      
      // Clear form
      setTitle("");
      setDescription("");
      setStatus("Pending");
      setErrors({});

      // Redirect after 1.5 seconds
      setTimeout(() => {
        setShowSuccess(false);
        navigate("/");
      }, 1500);

    } catch (error) {
      console.error("Failed to add task:", error);
      setApiError("A network error occurred. Please make sure the backend is running and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center py-4 animate-fade-in">
      <div className="col-12 col-md-8 col-lg-6">
        
        {/* Floating Success Notification */}
        {showSuccess && (
          <div className="toast-success-custom">
            <i className="bi bi-check-circle-fill" style={{ fontSize: '1.2rem' }}></i>
            <div>
              <strong className="d-block">Success!</strong>
              <span className="small">Task has been created. Redirecting...</span>
            </div>
          </div>
        )}

        {/* Back Link */}
        <div className="mb-4">
          <Link to="/" className="text-muted d-inline-flex align-items-center gap-1 small fw-medium">
            <i className="bi bi-arrow-left"></i> Back to Dashboard
          </Link>
        </div>

        {/* Card Container */}
        <div className="card shadow-sm p-4 border-0" style={{ borderRadius: "var(--radius-xl)", backgroundColor: "var(--bg-card)" }}>
          <div className="card-body p-2">
            <h3 className="fw-bold mb-1" style={{ fontFamily: "var(--font-heading)" }}>Create New Task</h3>
            <p className="text-muted mb-4 small">Assign a title, description, and status to define your project task milestone.</p>
            
            {apiError && (
              <div className="alert alert-danger d-flex align-items-center gap-2 mb-4" role="alert">
                <i className="bi bi-exclamation-triangle-fill"></i>
                <div className="small">{apiError}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              
              {/* Title input */}
              <div className="mb-3">
                <label htmlFor="taskTitle" className="form-label fw-semibold small">
                  Task Title <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  id="taskTitle"
                  className={`form-control form-control-custom ${errors.title ? "is-invalid" : ""}`}
                  placeholder="e.g. Implement User Authentication"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) setErrors({ ...errors, title: "" });
                  }}
                  disabled={isSubmitting}
                />
                {errors.title && (
                  <div className="invalid-feedback text-danger mt-1 small">
                    {errors.title}
                  </div>
                )}
              </div>

              {/* Description textarea */}
              <div className="mb-3">
                <label htmlFor="taskDesc" className="form-label fw-semibold small">
                  Description <span className="text-danger">*</span>
                </label>
                <textarea
                  id="taskDesc"
                  className={`form-control form-control-custom ${errors.description ? "is-invalid" : ""}`}
                  placeholder="Provide a detailed task overview (minimum 20 characters)..."
                  rows="4"
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description) setErrors({ ...errors, description: "" });
                  }}
                  disabled={isSubmitting}
                />
                {errors.description && (
                  <div className="invalid-feedback text-danger mt-1 small">
                    {errors.description}
                  </div>
                )}
                <div className="form-text text-muted small mt-1">
                  Character count: <span className={description.length < 20 ? "text-danger" : "text-success"}>{description.length}</span> / 20 minimum
                </div>
              </div>

              {/* Status Selection Dropdown */}
              <div className="mb-4">
                <label htmlFor="taskStatus" className="form-label fw-semibold small">
                  Initial Status
                </label>
                <select
                  id="taskStatus"
                  className="form-select form-select-custom"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  disabled={isSubmitting}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>

              {/* Submit Buttons */}
              <div className="d-flex gap-3 mt-4">
                <Link to="/" className="btn btn-outline-secondary flex-grow-1 py-2" style={{ borderRadius: 'var(--radius-md)' }}>
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="btn btn-primary flex-grow-1 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Saving...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle-fill"></i> Save Task
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AddTask;