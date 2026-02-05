import React, { useState } from "react";
import { Link } from "react-router-dom";

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    const token = localStorage.getItem("jwt") || localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to change your password.");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost/mrJonas/backend/public/index.php/auth?action=change_password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            current_password: currentPassword,
            new_password: newPassword,
          }),
        }
      );
      const data = await res.json();

      if (data.error) {
        setMessage(data.error);
        return;
      }

      setMessage(data.message || "Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setMessage("Change failed: " + err.message);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-[#f9f9f9] px-4"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <div className="bg-white w-full max-w-md p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold mb-2 text-[#00731D] text-center">
          Change Password
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Update your password using your current credentials.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
            required
          />
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
            required
          />
          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
            required
          />
          <button
            type="submit"
            className="w-full bg-[#00731D] text-white py-3 rounded font-semibold hover:bg-[#35ff69] transition"
          >
            Change Password
          </button>
        </form>

        {message && <p className="mt-3 text-sm text-gray-600">{message}</p>}

        <div className="mt-6 text-center text-sm">
          <Link to="/dashboard" className="text-[#00731D] font-semibold hover:underline">
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
