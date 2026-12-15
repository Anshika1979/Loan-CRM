import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/admin/customers")
      .then((res) => setCustomers(res.data))
      .catch(() => setError("Unable to load customers"));
  }, []);

  const filteredCustomers = customers.filter((customer) => {
    const value = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(value) ||
      customer.email.toLowerCase().includes(value) ||
      customer.phone.includes(value)
    );
  });

  return (
    <div className="container page-content">
      <h2>Customer Management</h2>
      <p className="text-muted">View all registered bank customers.</p>

      <input
        type="text"
        className="form-control my-4"
        placeholder="Search by name, email or phone"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive admin-table-container">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Registration Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer._id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>
                  {new Date(customer.createdAt).toLocaleDateString("en-IN")}
                </td>
                <td>
                  <Link
                    to={`/admin/customers/${customer._id}/history`}
                    className="btn btn-sm btn-primary"
                  >
                    View History
                  </Link>
                </td>
              </tr>
            ))}

            {filteredCustomers.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;