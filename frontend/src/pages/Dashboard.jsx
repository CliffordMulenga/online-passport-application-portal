import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ApplicantDashboard from "./ApplicantDashboard";
import AdminDashboard from "./AdminDashboard";

function Dashboard() {
  const { role, token } = useContext(AuthContext);

  if (!token) {
    return (
      <div className="p-6 text-center bg-[#f9f9f9]" style={{ fontFamily: "Montserrat, sans-serif" }}>
        <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
        <p className="mt-4 text-gray-700">You must be logged in to view the dashboard.</p>
      </div>
    );
  }

  if (role === "user") {
    return <ApplicantDashboard />;
  }

  if (role === "admin") {
    return <AdminDashboard />;
  }

  return (
    <div className="p-6 text-center bg-[#f9f9f9]" style={{ fontFamily: "Montserrat, sans-serif" }}>
      <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
      <p className="mt-4 text-gray-700">Your role does not have permission to view this dashboard.</p>
    </div>
  );
}

export default Dashboard;
