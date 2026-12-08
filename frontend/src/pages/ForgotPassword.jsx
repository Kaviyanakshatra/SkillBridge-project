
import React, { useState } from "react";
import API from "../services/api";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!email.trim()) {
            setError("Please enter your email!");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/password/forgot", {
                email: email.trim()
            });

            setMessage(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to process your request. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Forgot Password?</h2>

                <p>
                    Enter your registered email address.
                    We will send a password reset link.
                </p>

                <form onSubmit={handleSubmit} noValidate>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    {error && <p className="error">{error}</p>}

                    {message && <p className="success">{message}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Sending..." : "Send Reset Link"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ForgotPassword;
