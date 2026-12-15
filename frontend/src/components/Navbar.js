import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const { key } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [key]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav aria-label="Main navigation" className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          BankLoan CRM
        </Link>

        <button
          type="button"
          className="navbar-toggler"
          aria-label="Toggle navigation"
          aria-controls="main-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div id="main-menu" className={`collapse navbar-collapse${open ? " show" : ""}`}>
          <div className="menu-links">
            {!user ? (
              <>
                <Link to="/login" className="btn btn-light btn-sm">
                  Customer Login
                </Link>

                <Link to="/signup" className="btn btn-warning btn-sm">
                  Signup
                </Link>

                <Link to="/admin/login" className="nav-link text-white">
                  Admin
                </Link>
              </>
            ) : user.role === "admin" ? (
              <>
                <Link to="/admin/dashboard" className="nav-link text-white">
                  Dashboard
                </Link>

                <Link to="/admin/customers" className="nav-link text-white">
                  Customers
                </Link>

                <button onClick={handleLogout} className="btn btn-light btn-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/dashboard" className="nav-link text-white">
                  Dashboard
                </Link>

                <Link to="/apply-loan" className="nav-link text-white">
                  Apply Loan
                </Link>

                <Link to="/my-applications" className="nav-link text-white">
                  My Applications
                </Link>

                <span className="navbar-user text-white">
                  {user.name}
                </span>

                <button onClick={handleLogout} className="btn btn-light btn-sm">
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;