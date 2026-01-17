import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Styles/Login.css"; // ✅ correct path

const LoginPage = () => {
    const [form, setForm] = useState({ email: "", password: "" });

    // Fixed typo: 'vlaue' → 'value'
    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login Data:", form);
        alert("Login submitted! Check console for data.");
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h2>Welcome Back</h2>
                    <p>Login to continue your journey</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        value={form.email}
                        onChange={handleChange}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        required
                        value={form.password}
                        onChange={handleChange}
                    />
                    <button type="submit" className="login-btn">Login</button>
                </form>

                <p className="login-footer">
                    Don't have an account?{" "}
                    <Link to="/register" className="login-link">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
