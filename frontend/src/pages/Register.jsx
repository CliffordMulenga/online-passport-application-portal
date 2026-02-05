import React, { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ full_name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost/mrJonas/backend/public/index.php/auth?action=register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-[#f9f9f9]" style={{ fontFamily: "Montserrat, sans-serif" }}>
      <form onSubmit={handleSubmit} className="bg-[#ffffff] p-8 rounded-lg shadow-md w-96">
        <h2 className="text-3xl font-bold mb-6 text-[#00731D] text-center">Register</h2>
        <p className="text-sm text-gray-600 mb-6 text-center">
          Registration is only allowed for applicants.
        </p>
        <input
          name="full_name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
        />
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
        <button type="submit" className="w-full bg-[#00731D] text-[#ffffff] py-3 rounded font-semibold hover:bg-[#35ff69] transition">
          Register
        </button>
        <p className="mt-3 text-sm text-gray-600">{message}</p>
        <p className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-[#00731D] font-semibold hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
