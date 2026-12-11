import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CustomerDashboard from "./pages/CustomerDashboard";
import ApplyLoan from "./pages/ApplyLoan";
import MyApplications from "./pages/MyApplications";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Customers from "./pages/Customers";
import LoanDetails from "./pages/LoanDetails";
import CustomerHistory from "./pages/CustomerHistory";
import NotFound from "./pages/NotFound";

import "./App.css";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Customer routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<CustomerDashboard />}
            />

            <Route
              path="/apply-loan"
              element={<ApplyLoan />}
            />

            <Route
              path="/my-applications"
              element={<MyApplications />}
            />
          </Route>

          {/* Admin routes */}
          <Route element={<AdminRoute />}>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/customers"
              element={<Customers />}
            />

            <Route
              path="/admin/loans/:id"
              element={<LoanDetails />}
            />

            <Route
              path="/admin/customers/:id/history"
              element={<CustomerHistory />}
            />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;