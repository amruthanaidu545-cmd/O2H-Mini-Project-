import { useState, useEffect } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username") || "Developer";

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleLogout = () => {
    // Clear storage keys
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    
    // Redirect to login
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">
      <div className="container-fluid max-width-container">
        {/* Brand / Logo */}
        <Link className="navbar-brand d-flex align-items-center" to={token ? "/" : "/login"}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary-accent me-2"
            style={{ color: "#3b82f6" }}
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span style={{ fontWeight: 700, fontFamily: "var(--font-heading)" }}>
            Project Management Portal
          </span>
        </Link>

        {/* Collapsible content (only shown if logged in) */}
        {token ? (
          <>
            {/* Hamburger Toggle */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarContent"
              aria-controls="navbarContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
                <li className="nav-item">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      isActive ? "nav-link active" : "nav-link"
                    }
                    end
                  >
                    <i className="bi bi-grid-1x2-fill me-1"></i> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/add-task"
                    className={({ isActive }) =>
                      isActive ? "nav-link active" : "nav-link"
                    }
                  >
                    <i className="bi bi-plus-circle-fill me-1"></i> Add Task
                  </NavLink>
                </li>
              </ul>

              {/* User Profile dropdown & Logout on Right */}
              <div className="d-flex align-items-center ms-auto gap-3">
                <button
                  onClick={toggleTheme}
                  className="theme-toggle-btn"
                  aria-label="Toggle theme"
                  title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
                >
                  {theme === "light" ? (
                    <i className="bi bi-moon-stars-fill text-white"></i>
                  ) : (
                    <i className="bi bi-sun-fill text-warning"></i>
                  )}
                </button>

                <div className="d-flex align-items-center">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center bg-primary text-white me-2"
                    style={{
                      width: "32px",
                      height: "32px",
                      fontSize: "0.85rem",
                      backgroundColor: "#2563eb",
                      fontWeight: 600
                    }}
                  >
                    {username.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white-50 small me-3">
                    Hi, <strong className="text-white">{username}</strong>
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="btn btn-outline-light btn-sm px-3 d-inline-flex align-items-center gap-1"
                  style={{ borderRadius: "var(--radius-md)" }}
                >
                  <i className="bi bi-box-arrow-right"></i> Logout
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="ms-auto">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle theme"
              title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
            >
              {theme === "light" ? (
                <i className="bi bi-moon-stars-fill text-white"></i>
              ) : (
                <i className="bi bi-sun-fill text-warning"></i>
              )}
            </button>
          </div>
        )}</div>
    </nav>
  );
}

export default Navbar;
