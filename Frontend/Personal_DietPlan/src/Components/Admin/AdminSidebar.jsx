import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaClipboardList, FaChartLine, FaUtensils, FaBars } from "react-icons/fa";
import "../../Styles/AdminSidebar.css";

const AdminSidebar = () => {
    const [isOpen, setIsOpen] = useState(true);
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? "active-link" : "";
    const toggleSidebar = () => setIsOpen(!isOpen);

    return (
        <>
            <button className="sidebar-toggle" onClick={toggleSidebar}><FaBars /></button>
            <aside className={`admin-sidebar ${isOpen ? "open" : "closed"}`}>
                <div className="sidebar-header">{isOpen && <h2>HealthyLife</h2>}</div>
                <nav className="sidebar-nav">
                    <Link to="/admin/dashboard" className={isActive("/admin/dashboard")}> <FaTachometerAlt /> {isOpen && "Dashboard"} </Link>
                    <Link to="/admin/users" className={isActive("/admin/users")}> <FaUsers /> {isOpen && "Users"} </Link>
                    <Link to="/admin/diet-plans" className={isActive("/admin/diet-plans")}> <FaClipboardList /> {isOpen && "Diet Plans"} </Link>
                    <Link to="/admin/food" className={isActive("/admin/food")}> <FaUtensils /> {isOpen && "Food"} </Link>
                    <Link to="/admin/reports" className={isActive("/admin/reports")}> <FaChartLine /> {isOpen && "Reports"} </Link>
                </nav>
            </aside>
        </>
    );
};

export default AdminSidebar;
