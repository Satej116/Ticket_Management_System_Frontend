import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import RoleBasedRedirect from "./RoleBasedRedirect";
import AdminDashboard from "../pages/admin/DashboardPage";
import AgentDashboard from "../pages/agent/DashboardPage";
import CustomerDashboard from "../pages/customer/DashboardPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RoleBasedRedirect />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Dashboards */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/agent/dashboard" element={<AgentDashboard />} />
      <Route path="/customer/dashboard" element={<CustomerDashboard />} />
    </Routes>
  );
}

export default AppRoutes;
