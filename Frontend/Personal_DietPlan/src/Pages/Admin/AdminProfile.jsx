import React, { useState } from "react";
import "../../Styles/AdminProfile.css";
import { FaUserEdit } from "react-icons/fa";

const AdminProfile = () => {
    const [admin, setAdmin] = useState({
        name: "Admin User",
        email: "admin@gmail.com",
        role: "Administrator",
        avatar: "https://i.pravatar.cc/150?img=12" // placeholder avatar
    });

    return (
        <div className="admin-profile-page">
            <h2>👤 Admin Profile</h2>

            <div className="profile-card">
                <div className="profile-avatar">
                    <img src={admin.avatar} alt="Admin Avatar" />
                </div>

                <div className="profile-info">
                    <div className="info-item">
                        <span className="label">Name:</span>
                        <span className="value">{admin.name}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Email:</span>
                        <span className="value">{admin.email}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Role:</span>
                        <span className="value">{admin.role}</span>
                    </div>

                    <button className="edit-btn">
                        <FaUserEdit /> Edit Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
