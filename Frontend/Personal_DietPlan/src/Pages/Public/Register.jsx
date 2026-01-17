import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Styles/Register.css"; // ✅ common CSS use

const RegisterPage = () => {
    const [form, setForm] = useState({ name: "", email: "", password: "" });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Register Data:", form);
        alert("Registration submitted! Check console for data.");
    };

    return (
        <div className="register-page">
            <div className="register-card">
                <div className="register-header">
                    <h2>Create Account</h2>
                    <p>Join us and start eating smarter today</p>
                </div>

                <form onSubmit={handleSubmit} className="register-form">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        required
                        value={form.name}
                        onChange={handleChange}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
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
                    <button type="submit" className="register-btn">Sign Up</button>
                </form>

                <p className="register-footer">
                    Already have an account?{" "}
                    <Link to="/login" className="register-link">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
