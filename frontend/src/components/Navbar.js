import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark px-4">
      <div className="container-fluid">

        {/* BRAND */}
        <Link
          className="navbar-brand fw-bold"
          to="/"
          onClick={closeMenu}
        >
          BankLoan CRM
        </Link>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVBAR DROPDOWN */}
        <div
          className={`navbar-menu ${menuOpen ? "is-open" : ""}`}
        >
          {!user ? (
            <>
              <Link
                to="/login"
                className="btn btn-light btn-sm"
                onClick={closeMenu}
              >
                Customer Login
              </Link>

              <Link
                to="/signup"
                className="btn btn-warning btn-sm"
                onClick={closeMenu}
              >
                Signup
              </Link>

              <Link
                to="/admin/login"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                Admin
              </Link>
            </>
          ) : user.role === "admin" ? (
            <>
              <Link
                to="/admin/dashboard"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                Dashboard
              </Link>

              <Link
                to="/admin/customers"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                Customers
              </Link>

              <button
                onClick={handleLogout}
                className="btn btn-light btn-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                Dashboard
              </Link>

              <Link
                to="/apply-loan"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                Apply Loan
              </Link>

              <Link
                to="/my-applications"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                My Applications
              </Link>

              <span className="navbar-user text-white">
                {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="btn btn-light btn-sm"
              >
                Logout
              </button>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;