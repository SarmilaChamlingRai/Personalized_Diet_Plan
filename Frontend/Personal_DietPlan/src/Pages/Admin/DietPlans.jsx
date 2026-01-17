import React from "react";
import "../../Styles/admin.css";

const DietPlans = () => {
    const plans = [
        { id: 1, title: "Weight Loss", calories: 1800 },
        { id: 2, title: "Muscle Gain", calories: 2500 },
    ];

    return (
        <div className="admin-page">
            <h2>📋 Diet Plans</h2>

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Plan Name</th>
                        <th>Calories</th>
                    </tr>
                </thead>
                <tbody>
                    {plans.map(plan => (
                        <tr key={plan.id}>
                            <td>{plan.id}</td>
                            <td>{plan.title}</td>
                            <td>{plan.calories}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DietPlans;
