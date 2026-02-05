import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { setToken, setRole } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        "http://localhost/mrJonas/backend/public/index.php/auth?action=login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();

      if (data.token) {
        // Save token in context and localStorage
        setToken(data.token);
        setRole(data.role);
        localStorage.setItem("jwt", data.token);

        setMessage("Login successful");
        navigate("/dashboard");
      } else {
        setMessage(data.error || "Login failed");
      }
    } catch (err) {
      setMessage("Login request failed: " + err.message);
    }
  };

  return (
    <div
      className="flex items-center justify-center h-screen bg-[#f9f9f9]"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-[#ffffff] p-8 rounded-lg shadow-md w-96"
      >
        <h2 className="text-3xl font-bold mb-6 text-[#00731D] text-center">
          Login
        </h2>
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
        />
        <button
          type="submit"
          className="w-full bg-[#00731D] text-[#ffffff] py-3 rounded font-semibold hover:bg-[#35ff69] transition"
        >
          Login
        </button>
        <p className="mt-3 text-sm text-gray-600">{message}</p>
        <div className="mt-2 text-right">
          <Link
            to="/forgot-password"
            className="text-sm text-[#00731D] font-semibold hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <p className="mt-4 text-sm text-center">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#00731D] font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;



