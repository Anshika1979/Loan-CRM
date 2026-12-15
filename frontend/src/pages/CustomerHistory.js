import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

const CustomerHistory = () => {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get(`/admin/customers/${id}/history`)
      .then((res) => setData(res.data))
      .catch(() => setError("Unable to load customer history"));
  }, [id]);

  if (error) {
    return <div className="container page-content alert alert-danger">{error}</div>;
  }

  if (!data) {
    return <div className="container page-content">Loading customer history...</div>;
  }

  return (
    <div className="container page-content">
      <h2>Customer History</h2>

      <div className="details-card my-4">
        <h4>{data.customer.name}</h4>
        <p>Email: {data.customer.email}</p>
        <p>Phone: {data.customer.phone}</p>
        <p>Total Applications: {data.loans.length}</p>
      </div>

      <h4>All Loan Applications</h4>

      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Applied Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.loans.map((loan) => (
              <tr key={loan._id}>
                <td>{loan.loanType}</td>
                <td>₹{loan.amount.toLocaleString("en-IN")}</td>
                <td>{loan.status}</td>
                <td>
                  {new Date(loan.createdAt).toLocaleDateString("en-IN")}
                </td>
                <td>
                  <Link
                    to={`/admin/loans/${loan._id}`}
                    className="btn btn-sm btn-primary"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}

            {data.loans.length === 0 && (
              <tr>
                <td colSpan="5">No loan history found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerHistory;