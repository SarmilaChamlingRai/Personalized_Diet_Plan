import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Styles/AdminRegister.css";

const AdminRegister = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Admin Registered:", formData);
        alert("Admin Registered Successfully");
    };

    return (
        <div className="auth-container">
            <h2>📝 Admin Register</h2>

            <form className="auth-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Admin Name"
                    onChange={handleChange}
                    required
                />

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

                <button type="submit">Register</button>

                {/* 🔗 Login Link */}
                <p className="auth-link-text">
                    Already have an account?{" "}
                    <Link to="/admin/login" className="auth-link">
                        Login here
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default AdminRegister;
