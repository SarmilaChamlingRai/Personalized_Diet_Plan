import React from "react";
import { FaUsers, FaAppleAlt, FaClipboardList, FaChartLine } from "react-icons/fa";
import "../../Styles/AdminReport.css";

const Reports = () => {
    const statsCards = [
        { title: "Total Users", value: 1234, icon: <FaUsers />, color: "#4caf50" },
        { title: "Total Meals", value: 567, icon: <FaAppleAlt />, color: "#ff9800" },
        { title: "Active Diet Plans", value: 234, icon: <FaClipboardList />, color: "#03a9f4" },
        { title: "Completed Reports", value: 45, icon: <FaChartLine />, color: "#e91e63" },
    ];

    const recentReports = [
        { id: 1, title: "Weekly User Growth", status: "Completed" },
        { id: 2, title: "Monthly Meal Distribution", status: "Pending" },
        { id: 3, title: "Diet Plan Analytics", status: "Completed" },
        { id: 4, title: "Daily Activity Summary", status: "Pending" },
    ];

    return (
        <div className="admin-page reports-page">
            <h2>📊 Admin Reports</h2>

            {/* Stats Cards */}
            <div className="reports-stats">
                {statsCards.map((card, idx) => (
                    <div className="report-card" key={idx} style={{ borderLeft: `5px solid ${card.color}` }}>
                        <div className="card-icon">{card.icon}</div>
                        <div className="card-info">
                            <h3>{card.title}</h3>
                            <p>{card.value.toLocaleString()}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="reports-charts">
                <div className="chart-card">
                    <h3>📈 User Growth Over Time</h3>
                    <div className="chart-placeholder">Graph placeholder (Integrate Chart.js or Recharts)</div>
                </div>
                <div className="chart-card">
                    <h3>🍏 Meal Distribution</h3>
                    <div className="chart-placeholder">Graph placeholder</div>
                </div>
            </div>

            {/* Recent Reports Table */}
            <div className="recent-reports">
                <h3>📝 Recent Reports</h3>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Report Title</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentReports.map((report) => (
                            <tr key={report.id}>
                                <td>{report.id}</td>
                                <td>{report.title}</td>
                                <td className={report.status.toLowerCase()}>{report.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Reports;
