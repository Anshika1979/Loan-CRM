import React, { useEffect, useState } from "react";
import API from "../services/api";

const MyApplications = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/loans/my-applications")
      .then((res) => setLoans(res.data))
      .catch(() => setError("Unable to load applications"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container page-content">Loading...</div>;

  return (
    <div className="container page-content">
      <h2>My Loan Applications</h2>
      <p className="text-muted">Track all your loan requests.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3 mt-2">
        {loans.map((loan) => (
          <div className="col-md-6" key={loan._id}>
            <div className="application-card">
              <h5>{loan.loanType}</h5>

              <p>
                Application ID: <small>{loan._id}</small>
              </p>

              <h4>₹{loan.amount.toLocaleString("en-IN")}</h4>

              <p>Duration: {loan.duration} months</p>

              <p>
                Submitted: {new Date(loan.createdAt).toLocaleDateString("en-IN")}
              </p>

              <p>
                Status:{" "}
                <span className={`badge bg-${loan.status === "Approved" ? "success" : loan.status === "Rejected" ? "danger" : "warning"}`}>
                  {loan.status}
                </span>
              </p>

              <h6>Application History</h6>

              {loan.history.map((item, index) => (
                <div key={index} className="history-item">
                  <strong>{item.status}</strong>
                  <p>{item.remarks}</p>
                  <small>
                    {new Date(item.date).toLocaleString("en-IN")}
                  </small>
                </div>
              ))}
            </div>
          </div>
        ))}

        {loans.length === 0 && (
          <p>You haven't applied for any loans yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyApplications;