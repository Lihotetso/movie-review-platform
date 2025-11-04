import React from "react";
import { Link } from "react-router-dom";

function Navbar({ user, handleLogout }) {
  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm px-4 py-2"
      style={{
        background: "linear-gradient(90deg, #007bff 0%, #0056d2 100%)",
        borderBottomLeftRadius: "12px",
        borderBottomRightRadius: "12px",
      }}
    >
      {/* Logo / Brand */}
      <Link
        className="navbar-brand fw-bold text-white d-flex align-items-center"
        to="/"
        style={{ fontSize: "1.4rem" }}
      >
        🎬 <span className="ms-2">MovieReviews</span>
      </Link>

      {/* Toggle Button (mobile) */}
      <button
        className="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
        style={{ color: "#fff" }}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar Links */}
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav me-auto">
          {user && (
            <>
              <li className="nav-item">
                <Link className="nav-link text-white fw-semibold" to="/">
                  🏠 Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white fw-semibold" to="/search">
                  🔍 Search
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white fw-semibold" to="/profile">
                  👤 Profile
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Right Side User Info */}
        {user && (
          <div className="d-flex align-items-center gap-3">
            <span
              className="text-white small d-none d-md-inline"
              style={{ fontWeight: "500" }}
            >
              Welcome,&nbsp;
              <strong>{user.email}</strong>
            </span>
            <button
              className="btn btn-light btn-sm fw-semibold shadow-sm"
              style={{
                borderRadius: "20px",
                color: "#0056d2",
              }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
