
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../Auth.css";

function Login({ onLogin }) {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      setError("Please enter your email!");
      return;
    }

    if (!emailPattern.test(formData.email.trim())) {
      setError("Please enter a valid email address!");
      return;
    }

    if (!formData.password) {
      setError("Please enter your password!");
      return;
    }

    try {
      const response = await API.post("/students/login", {
        email: formData.email.trim(),
        password: formData.password,
      });

      alert("Login successful!");

      setError("");
      onLogin(response.data);

    } catch (error) {
      setError(
        error.response?.data || "Invalid email or password!"
      );
    }
  };

  return (
    <div className="auth-card">

      <h2>Student Login</h2>

      <form onSubmit={handleSubmit} noValidate>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <div style={{ textAlign: "right", margin: "10px 0" }}>
          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {error}
          </p>
        )}

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default Login;
