// src/Pages/User/DietPlanTable.jsx
import React from "react";
import "../../Styles/DietPlanTable.css";

const DietPlanTable = ({ bmiCategory, mealType }) => {
    // Example meal data mapping (you can extend)
    const weeklyMeals = {
        "Underweight": {
            Breakfast: ["Oatmeal + Banana", "Egg Sandwich", "Pancakes + Honey", "Omelette + Toast", "Bagel + Peanut Butter", "French Toast + Eggs", "Oatmeal + Banana"],
            Lunch: ["Chicken + Rice + Veggies", "Beef + Rice + Veggies", "Turkey + Quinoa + Veggies", "Chicken + Pasta + Veggies", "Salmon + Rice + Veggies", "Beef + Pasta + Veggies", "Chicken + Rice + Veggies"],
            Snack: ["Protein Shake", "Nuts + Yogurt", "Protein Bar", "Milk + Nuts", "Protein Shake", "Nuts + Milk", "Protein Bar"],
            Dinner: ["Salmon + Quinoa + Broccoli", "Chicken + Sweet Potato + Veggies", "Salmon + Brown Rice + Veggies", "Beef + Quinoa + Veggies", "Chicken + Sweet Potato + Veggies", "Salmon + Quinoa + Veggies", "Beef + Quinoa + Veggies"]
        },
        "Normal": {
            Breakfast: ["Greek Yogurt + Berries", "Oatmeal + Blueberries", "Smoothie Bowl", "Greek Yogurt + Berries", "Oatmeal + Banana", "Smoothie Bowl", "Greek Yogurt + Berries"],
            Lunch: ["Grilled Fish + Salad", "Grilled Chicken + Salad", "Grilled Fish + Salad", "Grilled Chicken + Veggies", "Grilled Fish + Salad", "Grilled Chicken + Salad", "Grilled Fish + Salad"],
            Snack: ["Apple + Almonds", "Carrot Sticks + Hummus", "Celery + Peanut Butter", "Apple + Almonds", "Carrot + Hummus", "Celery + Peanut Butter", "Apple + Almonds"],
            Dinner: ["Steamed Veggies + Tofu", "Grilled Fish + Veggies", "Steamed Veggies + Lentils", "Vegetable Soup + Tofu", "Steamed Veggies + Lentils", "Vegetable Soup + Tofu", "Steamed Veggies + Lentils"]
        }
    };

    const plan = weeklyMeals[bmiCategory] || weeklyMeals["Normal"]; // default to Normal if category missing

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const mealTimes = ["Breakfast", "Lunch", "Snack", "Dinner"];

    return (
        <div className="diet-table-container">
            <table className="diet-plan-table">
                <thead>
                    <tr>
                        <th>Day</th>
                        <th>Meal Time</th>
                        <th>Meal</th>
                    </tr>
                </thead>
                <tbody>
                    {days.map((day, dayIndex) =>
                        mealTimes.map((mealTime, mealIndex) => (
                            <tr key={`${day}-${mealTime}`}>
                                {mealIndex === 0 && <td rowSpan={mealTimes.length}>{day}</td>}
                                <td>{mealTime}</td>
                                <td>{plan[mealTime][dayIndex]}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default DietPlanTable;
