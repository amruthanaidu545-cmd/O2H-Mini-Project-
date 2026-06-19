import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  // Form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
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
    }
    if (!password) {
      tempErrors.password = "Password is required.";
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
      const res = await API.post("/auth/login", {
        username: username.trim(),
        password,
      });

      // Save credentials in storage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.user.username);

      setSuccessMessage("Success! Welcome back.");
      
      // Navigate to dashboard
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      console.error("Login failure:", error);
      if (error.response && error.response.data && error.response.data.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Network error: Please verify the backend is running and try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center animate-fade-in" style={{ minHeight: "75vh" }}>
      <div className="col-12 col-sm-10 col-md-7 col-lg-5">
        
        {/* Floating Success Toast */}
        {successMessage && (
          <div className="toast-success-custom">
            <i className="bi bi-check-circle-fill" style={{ fontSize: '1.2rem' }}></i>
            <div>
              <strong>Success</strong>
              <span className="small d-block">{successMessage}</span>
            </div>
          </div>
        )}

        {/* Login Card */}
        <div className="card shadow-sm p-4 border-0" style={{ borderRadius: "var(--radius-xl)", backgroundColor: "var(--bg-card)" }}>
          <div className="card-body p-3">
            <div className="text-center mb-4">
              {/* Premium Icon Logo */}
              <div 
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{ width: '56px', height: '56px', backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}
              >
                <i className="bi bi-shield-lock" style={{ fontSize: '1.8rem' }}></i>
              </div>
              <h3 className="fw-bold mb-1" style={{ fontFamily: "var(--font-heading)" }}>Sign In</h3>
              <p className="text-muted small">Access your task dashboard and team workloads.</p>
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
                <label htmlFor="loginUsername" className="form-label fw-semibold small">
                  Username
                </label>
                <input
                  type="text"
                  id="loginUsername"
                  className={`form-control form-control-custom ${errors.username ? "is-invalid" : ""}`}
                  placeholder="Enter your username"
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
              <div className="mb-4">
                <label htmlFor="loginPassword" className="form-label fw-semibold small">
                  Password
                </label>
                <input
                  type="password"
                  id="loginPassword"
                  className={`form-control form-control-custom ${errors.password ? "is-invalid" : ""}`}
                  placeholder="Enter password"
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

              {/* Action Button */}
              <button
                type="submit"
                className="btn btn-primary w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Authenticating...
                  </>
                ) : (
                  <>
                    <i className="bi bi-box-arrow-in-right"></i> Sign In
                  </>
                )}
              </button>

            </form>

            <div className="text-center mt-4">
              <span className="text-muted small">
                Don't have an account?{" "}
                <Link to="/register" className="fw-semibold text-primary">
                  Register here
                </Link>
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
