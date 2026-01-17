import React, { useState, useEffect } from "react";
import { FaUsers, FaAppleAlt, FaClipboardList, FaUserPlus, FaChartLine } from "react-icons/fa";
import "../../Styles/AdminBody.css";

const AdminBody = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalMeals: 0,
        activePlans: 0,
        todayUsers: 0
    });

    useEffect(() => {
        // Simulate fetching data
        setTimeout(() => {
            setStats({
                totalUsers: 1234,
                totalMeals: 567,
                activePlans: 234,
                todayUsers: 45
            });
        }, 500);
    }, []);

    const statsCards = [
        { title: "Total Users", value: stats.totalUsers, color: "#4caf50", icon: <FaUsers /> },
        { title: "Total Meals", value: stats.totalMeals, color: "#ff9800", icon: <FaAppleAlt /> },
        { title: "Active Plans", value: stats.activePlans, color: "#03a9f4", icon: <FaClipboardList /> },
        { title: "Today's Users", value: stats.todayUsers, color: "#e91e63", icon: <FaUserPlus /> }
    ];

    const recentActivities = [
        "User John Doe signed up.",
        "New Diet Plan added by Admin.",
        "Meal statistics updated.",
        "Weekly report generated.",
        "User Jane Smith updated profile."
    ];

    return (
        <div className="admin-body-container">
            <h2 className="dashboard-title">📊 Dashboard Overview</h2>

            {/* Stats Cards */}
            <div className="stats-cards">
                {statsCards.map((card, index) => (
                    <div key={index} className="stats-card" style={{ borderLeft: `5px solid ${card.color}` }}>
                        <div className="card-header">
                            <div className="card-icon">{card.icon}</div>
                            <h3>{card.title}</h3>
                        </div>
                        <p className="card-value">{card.value.toLocaleString()}</p>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="charts-section">
                <div className="chart-card">
                    <h3>📈 User Growth</h3>
                    <p>Graph Placeholder (Integrate Chart.js or Recharts)</p>
                </div>
                <div className="chart-card">
                    <h3>🍏 Meal Distribution</h3>
                    <p>Graph Placeholder (Integrate Chart.js or Recharts)</p>
                </div>
            </div>

            {/* Recent Activities */}
            <div className="recent-activities">
                <h3>📝 Recent Activities</h3>
                <ul>
                    {recentActivities.map((act, idx) => (
                        <li key={idx}>• {act}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AdminBody;
