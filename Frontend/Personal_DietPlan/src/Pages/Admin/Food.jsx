import React from "react";
import "../../Styles/admin.css";

const Food = () => {
    const foods = [
        { id: 1, name: "Apple", calories: 95 },
        { id: 2, name: "Rice", calories: 200 },
    ];

    return (
        <div className="admin-page">
            <h2>🍽️ Food List</h2>

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Food Name</th>
                        <th>Calories</th>
                    </tr>
                </thead>
                <tbody>
                    {foods.map(food => (
                        <tr key={food.id}>
                            <td>{food.id}</td>
                            <td>{food.name}</td>
                            <td>{food.calories}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Food;
