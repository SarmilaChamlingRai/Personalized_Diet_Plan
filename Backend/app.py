# app.py - Nepali Diet + 7-Day Planner (Safe if model missing)
import streamlit as st
import pandas as pd
import numpy as np
import joblib
import os

# --- Page Setup ---
st.set_page_config(page_title="Nepali Diet Planner", page_icon="🍲", layout="wide")
st.title("🍲 Nepali 7-Day Diet Planner + Health Risk")

# --- Load trained model
MODEL_PATH = r"D:\Diet_Plan\Backend\Models\save_models\nepali_rf_final.pkl"
model = joblib.load(MODEL_PATH) if os.path.exists(MODEL_PATH) else None

# --- Input Form ---
with st.form("diet_form"):
    st.subheader("👤 Basic Info")
    col1, col2 = st.columns(2)
    with col1:
        age = st.number_input("Age", 18, 100, 30)
        height = st.number_input("Height (cm)", 140, 220, 165)
        weight = st.number_input("Weight (kg)", 35, 150, 70)
    with col2:
        gender = st.selectbox("Gender", ["Male","Female","Other"])
        goal = st.selectbox("Goal", ["Lose weight", "Gain weight", "Maintain weight"])
        activity = st.selectbox("Activity Level", ["Sedentary", "Light", "Moderate", "Very Active"])

    st.subheader("Preferences & Allergies")
    prefs = st.multiselect("Dietary Preferences",
                           ["Vegetarian", "Non-vegetarian", "Gluten-Free", "Low-Carb", "Dairy-Free", "Vegan", "Pescatarian"])
    allergies = st.multiselect("Allergies or Intolerances",
                              ["Nuts", "Shellfish", "Soy", "Eggs", "None"])

    submitted = st.form_submit_button("Generate 7-Day Diet Plan")

# --- Generate Plan ---
if submitted:
    # --- BMI ---
    bmi = round(weight / ((height/100)**2), 1)
    if bmi < 18.5:
        bmi_cat = "Underweight"
    elif bmi < 25:
        bmi_cat = "Normal"
    elif bmi < 30:
        bmi_cat = "Overweight"
    else:
        bmi_cat = "Obese"

    st.subheader("🩺 BMI & Category")
    st.write(f"**BMI:** {bmi}")
    st.write(f"**BMI Category:** {bmi_cat}")

    # --- Risk prediction only if model exists ---
    if model:
        input_df = pd.DataFrame([{
            'age': age,
            'height': height,
            'weight': weight,
            'bmi': bmi,
            'calories': 500,
            'protein_g': 25,
            'carbs_g': 50,
            'fat_g': 15,
            'sex': gender,
            'blood_group': 'A+',
            'blood_pressure': 'Normal',
            'sugar_level': 'Normal',
            'allergies': "None" if len(allergies)==0 else allergies[0],
            'food_name': 'Dal Bhat',
            'vegetarian': 'Yes' if 'Vegetarian' in prefs else 'No',
            'non_vegetarian': 'No' if 'Vegetarian' in prefs else 'Yes',
            'keto': 'Yes' if 'Low-Carb' in prefs else 'No',
            'gluten_free': 'Yes' if 'Gluten-Free' in prefs else 'No',
            'sugar_free': 'No',
            'oil_free': 'No'
        }])
        risk_prob = model.predict_proba(input_df)[0,1]
        risk_pred = model.predict(input_df)[0]
        st.subheader("⚠️ Health Risk")
        st.write(f"Predicted Risk: **{'High' if risk_pred else 'Low'}**")
        st.write(f"Probability (High-Risk): **{risk_prob:.2%}**")
    else:
        risk_prob = 0.0
        st.info(" Health risk info not available. Diet plan still ready!")

    # --- Meal Pools ---
    breakfast_pool = ["Oats-porridge", "Vegetable Momo", "Poha", "Whole-wheat Roti + Veg curry",
                      "Boiled eggs + Toast", "Fruit salad + Yogurt", "Dal-chiura"]
    lunch_pool = ["Dal-Bhat-Tarkari", "Chicken curry + Rice", "Vegetable Pulao", "Fish curry + Roti",
                  "Mutton curry + Rice", "Aloo-Tama + Rice", "Spinach curry + Roti"]
    snacks_pool = ["Roasted peanuts", "Fruit bowl", "Vegetable soup", "Sprouts salad",
                   "Yogurt smoothie", "Whole-grain biscuit", "Green tea + nuts"]
    dinner_pool = ["Khichadi + pickle", "Vegetable Khana set", "Grilled paneer + Salad",
                   "Tuna curry + Rice", "Egg curry + Roti", "Mushroom curry + Rice", "Light Dal-soup + Roti"]

    n_days = 7
    DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]

    def sample_pool(pool):
        return np.random.choice(pool, n_days, replace=len(pool)<n_days)

    np.random.seed(int(risk_prob*100))

    if goal=="Lose weight":
        breakfast = sample_pool(breakfast_pool[:4])
        lunch = sample_pool(lunch_pool[:4])
        snacks = sample_pool(snacks_pool[:4])
        dinner = sample_pool(dinner_pool[:4])
    elif goal=="Gain weight":
        breakfast = sample_pool(breakfast_pool[3:])
        lunch = sample_pool(lunch_pool[3:])
        snacks = sample_pool(snacks_pool[3:])
        dinner = sample_pool(dinner_pool[3:])
    else:
        breakfast = sample_pool(breakfast_pool)
        lunch = sample_pool(lunch_pool)
        snacks = sample_pool(snacks_pool)
        dinner = sample_pool(dinner_pool)

    plan_df = pd.DataFrame({
        "Day": DAYS,
        "Breakfast": breakfast,
        "Lunch": lunch,
        "Snacks": snacks,
        "Dinner": dinner
    })

    st.subheader("📅 7-Day Personalized Diet Plan")
    st.dataframe(plan_df.style.set_properties(**{
        'background-color':'#f5f5f5',
        'color':'black',
        'border':'1px solid white'
    }))

  
