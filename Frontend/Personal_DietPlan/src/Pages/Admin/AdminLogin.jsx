import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../Styles/AdminLogin.css";

const AdminLogin = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.email === "admin@gmail.com" && formData.password === "admin123") {
            navigate("/admin/dashboard");
        } else {
            alert("Invalid Admin Credentials");
        }
    };

    return (
        <div className="auth-container">
            <h2>🔐 Admin Login</h2>

            <form className="auth-form" onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Admin Email"
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />

                <button type="submit">Login</button>

                {/* 🔗 Register Link */}
                <p className="auth-link-text">
                    Don’t have an account?{" "}
                    <Link to="/admin/register" className="auth-link">
                        Register here
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default AdminLogin;
