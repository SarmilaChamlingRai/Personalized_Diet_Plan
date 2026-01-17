// src/Layouts/AdminLayout.jsx
import { Outlet } from "react-router-dom";
import AdminHeader from "../Components/Admin/AdminHeader";
import AdminSidebar from "../Components/Admin/AdminSidebar";
import "../Styles/admin.css";

export default function AdminLayout() {
    return (
        <div className="admin-layout">
            {/* Header at top */}
            <AdminHeader />

            <div className="admin-main">
                {/* Sidebar */}
                <AdminSidebar />

                {/* Main content */}
                <main className="admin-content">
                    {/* Outlet for nested routes */}
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
