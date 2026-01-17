import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaUserCircle, FaChevronDown } from "react-icons/fa";
import "../../Styles/AdminHeader.css";

const AdminHeader = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState(5);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const adminName = "Admin User";

    const handleNotificationsClick = () => {
        setNotifications(0); // Clear notifications
    };

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleLogout = () => {
        console.log("Logging out...");
        navigate("/admin/login"); // Redirect to Admin Login page
    };

    const handleProfile = () => {
        navigate("/admin/profile"); // Redirect to Admin Profile page
    };

    return (
        <header className="admin-header">
            {/* Left Section */}
            <div className="header-left">
                <h1 className="admin-title">⚡ Admin Panel</h1>
            </div>

            {/* Right Section */}
            <div className="header-right">
                {/* Notifications */}
                <div className="notification-wrapper" onClick={handleNotificationsClick}>
                    <FaBell className="bell-icon" />
                    {notifications > 0 && (
                        <span className="notification-badge">{notifications}</span>
                    )}
                </div>

                {/* Admin Avatar + Dropdown */}
                <div className="admin-dropdown-wrapper" onClick={toggleDropdown}>
                    <FaUserCircle className="admin-avatar" />
                    <span className="admin-name">{adminName}</span>
                    <FaChevronDown className={`chevron ${dropdownOpen ? "open" : ""}`} />
                    {dropdownOpen && (
                        <div className="dropdown-menu">
                            <button onClick={handleLogout}>Logout</button>
                            <button onClick={handleProfile}>Profile</button> {/* 🔹 Profile click */}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
