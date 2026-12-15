import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/loans/my-applications")
      .then((res) => setLoans(res.data))
      .catch(() => setError("Unable to load loan applications"));
  }, []);

  const pending = loans.filter(
    (loan) => loan.status === "Pending" ||
              loan.status === "Under Review"
  ).length;

  const approved = loans.filter(
    (loan) => loan.status === "Approved"
  ).length;

  return (
    <div className="container page-content">
      <h2>Welcome, {user?.name}!</h2>
      <p className="text-muted">
        Manage your banking and loan applications here.
      </p>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="stat-card">
            <h6>Total Applications</h6>
            <h2>{loans.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card">
            <h6>Pending Applications</h6>
            <h2>{pending}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card">
            <h6>Approved Loans</h6>
            <h2>{approved}</h2>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <Link to="/apply-loan" className="btn btn-primary">
          + Apply for a Loan
        </Link>

        <Link to="/my-applications" className="btn btn-outline-primary">
          View Applications
        </Link>
      </div>

      <h4 className="mt-5 mb-3">Recent Applications</h4>

      <div className="table-responsive">
        <table className="table table-bordered bg-white">
          <thead>
            <tr>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Duration</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loans.slice(0, 5).map((loan) => (
              <tr key={loan._id}>
                <td>{loan.loanType}</td>
                <td>₹{loan.amount.toLocaleString("en-IN")}</td>
                <td>{loan.duration} months</td>
                <td>
                  <span className={`status ${loan.status.toLowerCase().replace(" ", "-")}`}>
                    {loan.status}
                  </span>
                </td>
              </tr>
            ))}

            {loans.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center">
                  No applications found. Apply for your first loan!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerDashboard;