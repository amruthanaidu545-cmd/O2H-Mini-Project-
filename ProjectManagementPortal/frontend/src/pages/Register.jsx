import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  // Form states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Validation / Fetch states
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // If already logged in, skip to dashboard
  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/");
    }
  }, [navigate]);

  const validateForm = () => {
    const tempErrors = {};
    
    if (!username.trim()) {
      tempErrors.username = "Username is required.";
    } else if (username.trim().length < 3) {
      tempErrors.username = "Username must be at least 3 characters long.";
    }

    if (!password) {
      tempErrors.password = "Password is required.";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters long.";
    }

    if (password !== confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await API.post("/auth/register", {
        username: username.trim(),
        password,
      });

      setSuccessMessage("Account created successfully! Redirecting to login page...");
      
      // Clear form
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setErrors({});

      // Redirect after 1.5 seconds
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.error("Registration error:", error);
      if (error.response && error.response.data && error.response.data.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Network error: Please make sure the backend is running.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center animate-fade-in" style={{ minHeight: "75vh" }}>
      <div className="col-12 col-sm-10 col-md-7 col-lg-5">
        
        {/* Success Toast */}
        {successMessage && (
          <div className="toast-success-custom">
            <i className="bi bi-check-circle-fill" style={{ fontSize: '1.2rem' }}></i>
            <div>
              <strong>Success</strong>
              <span className="small d-block">{successMessage}</span>
            </div>
          </div>
        )}

        {/* Card container */}
        <div className="card shadow-sm p-4 border-0" style={{ borderRadius: "var(--radius-xl)", backgroundColor: "var(--bg-card)" }}>
          <div className="card-body p-3">
            <div className="text-center mb-4">
              <div 
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{ width: '56px', height: '56px', backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}
              >
                <i className="bi bi-person-plus" style={{ fontSize: '1.8rem' }}></i>
              </div>
              <h3 className="fw-bold mb-1" style={{ fontFamily: "var(--font-heading)" }}>Create Account</h3>
              <p className="text-muted small">Register a developer account to get started.</p>
            </div>

            {errorMessage && (
              <div className="alert alert-danger d-flex align-items-center gap-2 mb-4" role="alert">
                <i className="bi bi-exclamation-triangle-fill"></i>
                <div className="small">{errorMessage}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              
              {/* Username Input */}
              <div className="mb-3">
                <label htmlFor="regUsername" className="form-label fw-semibold small">
                  Username <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  id="regUsername"
                  className={`form-control form-control-custom ${errors.username ? "is-invalid" : ""}`}
                  placeholder="Choose username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errors.username) setErrors({ ...errors, username: "" });
                  }}
                  disabled={isSubmitting}
                />
                {errors.username && (
                  <div className="invalid-feedback text-danger mt-1 small">
                    {errors.username}
                  </div>
                )}
              </div>

              {/* Password Input */}
              <div className="mb-3">
                <label htmlFor="regPassword" className="form-label fw-semibold small">
                  Password <span className="text-danger">*</span>
                </label>
                <input
                  type="password"
                  id="regPassword"
                  className={`form-control form-control-custom ${errors.password ? "is-invalid" : ""}`}
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: "" });
                  }}
                  disabled={isSubmitting}
                />
                {errors.password && (
                  <div className="invalid-feedback text-danger mt-1 small">
                    {errors.password}
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div className="mb-4">
                <label htmlFor="regConfirmPassword" className="form-label fw-semibold small">
                  Confirm Password <span className="text-danger">*</span>
                </label>
                <input
                  type="password"
                  id="regConfirmPassword"
                  className={`form-control form-control-custom ${errors.confirmPassword ? "is-invalid" : ""}`}
                  placeholder="Verify password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: "" });
                  }}
                  disabled={isSubmitting}
                />
                {errors.confirmPassword && (
                  <div className="invalid-feedback text-danger mt-1 small">
                    {errors.confirmPassword}
                  </div>
                )}
              </div>

              {/* Action Submit */}
              <button
                type="submit"
                className="btn btn-primary w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <i className="bi bi-person-check-fill"></i> Register
                  </>
                )}
              </button>

            </form>

            <div className="text-center mt-4">
              <span className="text-muted small">
                Already have an account?{" "}
                <Link to="/login" className="fw-semibold text-primary">
                  Sign In
                </Link>
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;
