import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const loanTypes = [
  "Home Loan",
  "Car Loan",
  "Personal Loan",
  "Business Loan",
  "Education Loan",
  "Gold Loan",
];

const ApplyLoan = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    loanType: "",
    amount: "",
    duration: "",
    employmentType: "",
    monthlyIncome: "",
    purpose: "",
  });

  const [documents, setDocuments] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (documents.length === 0) {
      setError("Please upload at least one document");
      return;
    }

    if (documents.length > 8) {
      setError("You can upload a maximum of 8 documents");
      return;
    }

    for (const item of documents) {
      if (!item.file) {
        setError("Please select a document file");
        return;
      }

      if (!["application/pdf", "image/jpeg", "image/png"].includes(item.file.type)) {
        setError("Only PDF, JPG and PNG files are allowed");
        return;
      }

      if (item.file.size > 5 * 1024 * 1024) {
        setError("Each document must be under 5 MB");
        return;
      }
    }

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append(
      "documentTypes",
      JSON.stringify(documents.map((item) => item.type))
    );

    documents.forEach((item) => {
      data.append("documents", item.file);
    });

    setLoading(true);

    try {
      await API.post("/loans/apply", data);

      alert("Loan application submitted successfully!");

      navigate("/my-applications");
    } catch (err) {
      setError(err.response?.data?.message || "Application failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page-content">
      <div className="form-container">
        <h2>Apply for a Loan</h2>
        <p className="text-muted">
          Fill in your details to submit a loan application.
        </p>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Loan Type</label>
            <select
              name="loanType"
              className="form-select"
              required
              value={form.loanType}
              onChange={handleChange}
            >
              <option value="">Select Loan Type</option>
              {loanTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Loan Amount (₹)</label>
              <input
                type="number"
                name="amount"
                className="form-control"
                placeholder="Enter loan amount"
                min="1"
                required
                value={form.amount}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Loan Duration (Months)</label>
              <input
                type="number"
                name="duration"
                className="form-control"
                placeholder="Example: 60"
                min="1"
                required
                value={form.duration}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mb-3">
            <label>Employment Type</label>
            <select
              name="employmentType"
              className="form-select"
              required
              value={form.employmentType}
              onChange={handleChange}
            >
              <option value="">Select Employment Type</option>
              <option value="Salaried">Salaried</option>
              <option value="Self Employed">Self Employed</option>
              <option value="Business Owner">Business Owner</option>
              <option value="Student">Student</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Monthly Income (₹)</label>
            <input
              type="number"
              name="monthlyIncome"
              className="form-control"
              placeholder="Enter monthly income"
              min="1"
              required
              value={form.monthlyIncome}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Purpose of Loan</label>
            <textarea
              name="purpose"
              className="form-control"
              rows="3"
              placeholder="Explain why you need this loan"
              required
              value={form.purpose}
              onChange={handleChange}
            />
          </div>

          <hr />

          <h5>Upload Required Documents</h5>
          <p className="text-muted small">
            Upload PDF, JPG or PNG files. Maximum 5 MB per file.
          </p>

          {documents.map((item, index) => (
            <div className="document-row mb-3" key={index}>
              <label>Document Type</label>

              <select
                className="form-select mb-2"
                required
                value={item.type}
                onChange={(e) => {
                  const updated = [...documents];
                  updated[index].type = e.target.value;
                  setDocuments(updated);
                }}
              >
                <option value="">Select Document</option>
                <option>Aadhaar Card</option>
                <option>PAN Card</option>
                <option>Address Proof</option>
                <option>Salary Slip</option>
                <option>Bank Statement</option>
                <option>Employment Proof</option>
                <option>Passport Size Photograph</option>
                <option>Other</option>
              </select>

              <input
                type="file"
                className="form-control"
                accept=".pdf,.jpg,.jpeg,.png"
                required
                onChange={(e) => {
                  const updated = [...documents];
                  updated[index].file = e.target.files[0];
                  setDocuments(updated);
                }}
              />

              <button
                type="button"
                className="btn btn-sm btn-outline-danger mt-2"
                onClick={() =>
                  setDocuments(documents.filter((_, i) => i !== index))
                }
              >
                Remove Document
              </button>
            </div>
          ))}

          <button
            type="button"
            className="btn btn-outline-primary mb-4"
            disabled={documents.length >= 8}
            onClick={() =>
              setDocuments([...documents, { type: "", file: null }])
            }
          >
            + Add Document
          </button>

          <div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Loan Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyLoan;