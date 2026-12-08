
import { useState } from "react";
import API from "../services/api";
import "../Auth.css";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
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

    // Name validation
    if (!formData.name.trim()) {
      setError("Please enter your name!");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      setError("Please enter a valid email address!");
      return;
    }

    // Password validation
    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters!");
      return;
    }

    // Phone validation
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(formData.phone)) {
      setError("Phone number must contain exactly 10 digits!");
      return;
    }

    try {
      const response = await API.post("/students", {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
      });

      alert("Registration successful!");
      console.log(response.data);

      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
      });

      setError("");

    } catch (error) {
      setError(
        error.response?.data || "Registration failed!"
      );
    }
  };

  return (
    <div className="auth-card">

      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit} noValidate>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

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

        <input
          type="tel"
          name="phone"
          placeholder="Enter 10 digit Phone"
          value={formData.phone}
          onChange={handleChange}
          maxLength="10"
          required
        />

        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {error}
          </p>
        )}

        <button type="submit">Register</button>

      </form>

    </div>
  );
}

export default Register;
