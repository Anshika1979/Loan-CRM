import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

const LoanDetails = () => {
  const { id } = useParams();

  const [loan, setLoan] = useState(null);
  const [status, setStatus] = useState("");
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchLoan = async () => {
    try {
      const response = await API.get("/admin/applications");
      const selected = response.data.find((item) => item._id === id);

      if (!selected) {
        setError("Loan application not found");
        return;
      }

      setLoan(selected);
      setStatus(selected.status);
    } catch {
      setError("Unable to load loan details");
    }
  };

  useEffect(() => {
    fetchLoan();
  }, [id]);

  const updateStatus = async () => {
    setError("");
    setMessage("");

    try {
      await API.put(`/admin/applications/${id}/status`, {
        status,
        remarks,
      });

      setMessage("Application status updated successfully");
      await fetchLoan();
      setRemarks("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update status"
      );
    }
  };

  const downloadDocument = async (index, filename) => {
    try {
      const response = await API.get(
        `/admin/applications/${id}/documents/${index}`,
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch {
      setError("Unable to download document");
    }
  };

  if (!loan) {
    return (
      <div className="container py-5">
        {error || "Loading loan details..."}
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2>Loan Application Details</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="details-card mt-4">
        <h4>Customer Information</h4>

        <p><strong>Name:</strong> {loan.user?.name}</p>
        <p><strong>Email:</strong> {loan.user?.email}</p>
        <p><strong>Phone:</strong> {loan.user?.phone}</p>

        <hr />

        <h4>Loan Information</h4>

        <p><strong>Loan Type:</strong> {loan.loanType}</p>
        <p><strong>Loan Amount:</strong> ₹{loan.amount.toLocaleString("en-IN")}</p>
        <p><strong>Duration:</strong> {loan.duration} months</p>
        <p><strong>Employment:</strong> {loan.employmentType}</p>
        <p><strong>Monthly Income:</strong> ₹{loan.monthlyIncome.toLocaleString("en-IN")}</p>
        <p><strong>Purpose:</strong> {loan.purpose}</p>

        <p>
          <strong>Current Status:</strong>{" "}
          <span className={`badge bg-${loan.status.toLowerCase().replace(" ", "-")}`}>
            {loan.status}
          </span>
        </p>

        <hr />

        <h4>Uploaded Documents</h4>

        {loan.documents.map((doc, index) => (
          <div key={index} className="document-display">
            <span>{doc.documentType}</span>

            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => downloadDocument(index, doc.originalName)}
            >
              Download
            </button>
          </div>
        ))}

        <hr />

        <h4>Application History</h4>

        {loan.history.map((item, index) => (
          <div className="history-item" key={index}>
            <strong>{item.status}</strong>
            <p>{item.remarks}</p>
            <small>
              {new Date(item.date).toLocaleString("en-IN")}
            </small>
          </div>
        ))}

        <hr />

        <h4>Update Application Status</h4>

        <select
          className="form-select mb-3"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>Under Review</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>

        <textarea
          className="form-control mb-3"
          placeholder="Enter admin remarks"
          rows="3"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />

        <button className="btn btn-primary" onClick={updateStatus}>
          Update Status
        </button>
      </div>
    </div>
  );
};

export default LoanDetails;