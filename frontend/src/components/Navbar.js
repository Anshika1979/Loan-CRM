import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <Link className="navbar-brand fw-bold" to="/">
        BankLoan CRM
      </Link>

      <div className="ms-auto d-flex align-items-center gap-3 flex-wrap">
        {!user ? (
          <>
            <Link to="/login" className="btn btn-light btn-sm">
              Customer Login
            </Link>

            <Link to="/signup" className="btn btn-warning btn-sm">
              Signup
            </Link>

            <Link to="/admin/login" className="btn btn-info btn-sm">
              Admin
            </Link>
          </>
        ) : user.role === "admin" ? (
          <>
            <Link to="/admin/dashboard" className="btn btn-info btn-sm">
              Dashboard
            </Link>

            <Link to="/admin/customers" className="btn btn-info btn-sm">
              Customers
            </Link>

            <button onClick={handleLogout} className="btn btn-light btn-sm">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="text-white">
              Dashboard
            </Link>

            <Link to="/apply-loan" className="text-white">
              Apply Loan
            </Link>

            <Link to="/my-applications" className="text-white">
              My Applications
            </Link>

            <span className="text-white">
              {user.name}
            </span>

            <button onClick={handleLogout} className="btn btn-light btn-sm">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;