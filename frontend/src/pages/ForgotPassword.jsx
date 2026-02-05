import React, { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setRequestMessage("");
    setResetMessage("");

    try {
      const res = await fetch(
        "http://localhost/mrJonas/backend/public/index.php/auth?action=request_reset",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );
      const data = await res.json();

      if (data.reset_token) {
        setResetToken(data.reset_token);
        setExpiresAt(data.expires_at || "");
      }
      setRequestMessage(data.message || "Reset request processed.");
    } catch (err) {
      setRequestMessage("Request failed: " + err.message);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setResetMessage("");

    if (newPassword !== confirmPassword) {
      setResetMessage("Passwords do not match.");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost/mrJonas/backend/public/index.php/auth?action=reset_password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            token: resetToken,
            new_password: newPassword,
          }),
        }
      );
      const data = await res.json();

      if (data.error) {
        setResetMessage(data.error);
        return;
      }

      setResetMessage(data.message || "Password reset successfully.");
    } catch (err) {
      setResetMessage("Reset failed: " + err.message);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-[#f9f9f9] px-4"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <div className="bg-white w-full max-w-md p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold mb-2 text-[#00731D] text-center">
          Forgot Password
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Request a reset token and set a new password.
        </p>

        <form onSubmit={handleRequestReset} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
            required
          />
          <button
            type="submit"
            className="w-full bg-[#00731D] text-white py-3 rounded font-semibold hover:bg-[#35ff69] transition"
          >
            Request Reset Token
          </button>
          {requestMessage && (
            <p className="text-sm text-gray-600">{requestMessage}</p>
          )}
        </form>

        {resetToken && (
          <div className="mt-6 rounded border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            <p className="font-semibold">Reset Token</p>
            <p className="break-all">{resetToken}</p>
            {expiresAt && (
              <p className="mt-1 text-xs text-green-700">
                Expires at: {expiresAt}
              </p>
            )}
          </div>
        )}

        <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Reset token"
            value={resetToken}
            onChange={(e) => setResetToken(e.target.value)}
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
            Reset Password
          </button>
          {resetMessage && (
            <p className="text-sm text-gray-600">{resetMessage}</p>
          )}
        </form>

        <div className="mt-6 text-center text-sm">
          <Link to="/login" className="text-[#00731D] font-semibold hover:underline">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
