import React, { useState } from "react";
import "../../Styles/Diet_PlanForm.css";

const DietPlanForm = () => {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        age: "",
        gender: "",
        height: "",
        weight: "",
        goal: "",
        activeLevel: "",
        bodyTypes: "",
        preferences: [],
        allergies: [],
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);

    // Handle form input
    const handleChange = (e) => {
        if (e.target.type === "checkbox") {
            const value = e.target.value;
            const key = e.target.name;
            setForm((prev) => ({
                ...prev,
                [key]: prev[key].includes(value)
                    ? prev[key].filter((v) => v !== value)
                    : [...prev[key], value],
            }));
        } else {
            setForm({ ...form, [e.target.name]: e.target.value });
        }
    };

    const nextStep = () => setStep((s) => s + 1);
    const prevStep = () => setStep((s) => s - 1);

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            // 1️⃣ Predict numeric BMI
            const bmiRes = await fetch("/api/predict_bmi", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    age: Number(form.age),
                    height: Number(form.height),
                    weight: Number(form.weight),
                    sex: form.gender,
                }),
            });
            const bmiData = await bmiRes.json();
            if (bmiData.error) throw new Error(bmiData.error);

            // 2️⃣ Predict BMI category
            const bmiCatRes = await fetch("/api/predict_bmi_category", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    age: Number(form.age),
                    height: Number(form.height),
                    weight: Number(form.weight),
                    sex: form.gender,
                }),
            });
            const bmiCatData = await bmiCatRes.json();
            if (bmiCatData.error) throw new Error(bmiCatData.error);

            // 3️⃣ Predict Meal class
            const mealRes = await fetch("/api/predict_meal", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    vegetarian: form.preferences.includes("Vegetarian") ? 1 : 0,
                    non_vegetarian: form.preferences.includes("Non-vegetarian") ? 1 : 0,
                    protein_g: 25,
                    carbs_g: 50,
                    fat_g: 15,
                    keto: form.preferences.includes("Low-Carb") ? 1 : 0,
                    gluten_free: form.preferences.includes("Gluten-Free") ? 1 : 0,
                    sugar_free: 0,
                    oil_free: 0,
                }),
            });
            const mealData = await mealRes.json();
            if (mealData.error) throw new Error(mealData.error);

            setResult({
                bmi: bmiData.predicted_bmi,
                bmi_category: bmiCatData.bmi_category,
                meal: mealData.predicted_meal_class,
            });

            setLoading(false);
            setStep(1); // optionally reset form

        } catch (err) {
            console.error(err);
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="diet-form-page">
            <div className="diet-form-card">
                <h2>Create Your Personalized Diet Plan</h2>
                <p>Step {step} of 4</p>

                {error && <p className="error-msg">{error}</p>}
                {loading && <p>Loading predictions...</p>}

                {!result && (
                    <form onSubmit={handleSubmit} className="diet-form">
                        {/* Step 1 */}
                        {step === 1 && (
                            <div className="form-step">
                                <input type="number" name="age" placeholder="Age" required value={form.age} onChange={handleChange} />
                                <select name="gender" required value={form.gender} onChange={handleChange}>
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                                <input type="number" name="height" placeholder="Height (cm)" required value={form.height} onChange={handleChange} />
                                <input type="number" name="weight" placeholder="Weight (kg)" required value={form.weight} onChange={handleChange} />
                            </div>
                        )}

                        {/* Step 2 */}
                        {step === 2 && (
                            <div className="form-step">
                                <select name="goal" required value={form.goal} onChange={handleChange}>
                                    <option value="">Select Goal</option>
                                    <option value="lose">Lose weight</option>
                                    <option value="gain">Gain weight</option>
                                    <option value="maintain">Maintain weight</option>
                                </select>
                                <select name="activeLevel" required value={form.activeLevel} onChange={handleChange}>
                                    <option value="">Activity Level</option>
                                    <option value="sedentary">Sedentary</option>
                                    <option value="light">Light</option>
                                    <option value="moderate">Moderate</option>
                                    <option value="very">Very Active</option>
                                </select>
                                <select name="bodyTypes" required value={form.bodyTypes} onChange={handleChange}>
                                    <option value="">Body Type</option>
                                    <option value="ectomorph">Ectomorph</option>
                                    <option value="mesomorph">Mesomorph</option>
                                    <option value="endomorph">Endomorph</option>
                                </select>
                            </div>
                        )}

                        {/* Step 3 */}
                        {step === 3 && (
                            <div className="form-step">
                                <h3>Dietary Preferences</h3>
                                {["Vegetarian", "Gluten-Free", "Dairy-Free", "Vegan", "Low-Carb", "Pescatarian", "Non-vegetarian"].map(pref => (
                                    <label key={pref}>
                                        <input type="checkbox" name="preferences" value={pref} onChange={handleChange} /> {pref}
                                    </label>
                                ))}
                            </div>
                        )}

                        {/* Step 4 */}
                        {step === 4 && (
                            <div className="form-step">
                                <h3>Allergies or Intolerances</h3>
                                {["Nuts", "Shellfish", "Soy", "Eggs", "None"].map(allergy => (
                                    <label key={allergy}>
                                        <input type="checkbox" name="allergies" value={allergy} onChange={handleChange} /> {allergy}
                                    </label>
                                ))}
                            </div>
                        )}

                        <div className="form-buttons">
                            {step > 1 && <button type="button" onClick={prevStep}>Back</button>}
                            {step < 4 && <button type="button" onClick={nextStep}>Next</button>}
                            {step === 4 && <button type="submit">Generate Diet Plan</button>}
                        </div>
                    </form>
                )}

                {/* Display Results */}
                {result && (
                    <div className="diet-result">
                        <h3>Results:</h3>
                        <p><strong>BMI:</strong> {result.bmi}</p>
                        <p><strong>BMI Category:</strong> {result.bmi_category}</p>
                        <p><strong>Recommended Meal Type:</strong> {result.meal}</p>
                        <button onClick={() => setResult(null)}>Create Another Plan</button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default DietPlanForm;
