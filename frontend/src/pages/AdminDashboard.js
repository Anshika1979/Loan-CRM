import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      const response = await API.get("/admin/dashboard");
      setData(response.data);
    } catch (err) {
      setError("Unable to load admin dashboard");
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (error) {
    return <div className="container py-5 alert alert-danger">{error}</div>;
  }

  if (!data) {
    return <div className="container py-5">Loading dashboard...</div>;
  }

  const stats = [
    {
      title: "Total Customers",
      value: data.totalCustomers,
      color: "blue",
    },
    {
      title: "Total Applications",
      value: data.totalApplications,
      color: "purple",
    },
    {
      title: "Pending Applications",
      value: data.pendingApplications,
      color: "orange",
    },
    {
      title: "Approved Loans",
      value: data.approvedApplications,
      color: "green",
    },
    {
      title: "Rejected Loans",
      value: data.rejectedApplications,
      color: "red",
    },
    {
      title: "Under Review",
      value: data.underReviewApplications,
      color: "purple",
    },
  ];

  return (
    <div className="container-fluid admin-container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="text-muted">Banking CRM overview</p>
        </div>

        <Link to="/admin/customers" className="btn btn-primary">
          Manage Customers
        </Link>
      </div>

      <div className="row g-3">
        {stats.map((item) => (
          <div className="col-sm-6 col-lg-4" key={item.title}>
            <div className={`admin-stat-card bg-${item.color}`}>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-stat-card mt-3">
        <p>Total Approved Loan Amount</p>
        <h2>
          ₹{data.totalApprovedLoanAmount.toLocaleString("en-IN")}
        </h2>
      </div>

      <div className="admin-table-container mt-4">
        <h4>Recent Loan Applications</h4>

        <div className="table-responsive mt-3">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Loan Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.recentApplications.map((loan) => (
                <tr key={loan._id}>
                  <td>{loan.user?.name || "Unknown"}</td>
                  <td>{loan.loanType}</td>
                  <td>₹{loan.amount.toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`badge bg-${loan.status.toLowerCase().replace(" ", "-")}`}>
                      {loan.status}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/admin/loans/${loan._id}`}
                      className="btn btn-sm btn-outline-primary"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}

              {data.recentApplications.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center">
                    No applications available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;