import React from "react";
import "../../Styles/HomePage.css";

// Images
import fruitImg from "../../assets/fruit.jpg";
import pureDietImg from "../../assets/pure-diet.jpg";
import softDrinksImg from "../../assets/soft-drinks.jpg";

// Icons
import mealIcon from "../../assets/icons/meal.png";
import liveTracking from "../../assets/icons/live_tracking.png";
import robotIcon from "../../assets/icons/robot.png";
import recipeBook from "../../assets/icons/recipe_book.png";

const HomePage = () => {
    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="home-hero">
                <div className="home-hero-left">
                    <div className="home-hero-image-wrapper">
                        <div className="home-hero-image-shape">
                            <img src={fruitImg} alt="Healthy salad planning" />
                        </div>
                        <div className="home-hero-floating">
                            <h4>Plan your week</h4>
                            <p>Balance calories, macros, and taste in one place.</p>
                        </div>
                    </div>
                </div>

                <div className="home-hero-right">
                    <p className="hero-small">Healthy food for a healthy weight</p>
                    <h1 className="hero-heading">
                        HEALTHY <span>FOOD</span>
                    </h1>
                    <p className="hero-body">
                        Build your personalized diet plan, track every meal, and explore
                        smart recommendations powered by nutrition insights. Stay
                        consistent, stay healthy.
                    </p>

                    <div className="hero-buttons">
                        <button className="hero-btn-primary">Read More</button>
                        <button className="hero-btn-secondary">Create Diet Plan</button>
                    </div>

                    <div className="hero-bottom-row">
                        <div className="hero-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                        <div className="hero-follow">
                            <span>Follow us</span>
                            <div className="hero-social-icons">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="home-about">
                <div className="about-left">
                    <img src={pureDietImg} alt="About Healthy Diet" />
                </div>
                <div className="about-right">
                    <h2>About HealthyLife</h2>
                    <p>
                        We believe eating healthy should be simple, enjoyable, and personalized.
                        Our platform helps you create balanced meal plans, track nutrition,
                        and build sustainable habits for long-term wellness.
                    </p>
                    <button className="about-btn">Learn More</button>
                </div>
            </section>

            {/* Personalized Diet Section */}
            <section className="home-personalized">
                <div className="personalized-inner">
                    <div className="personalized-left">
                        <img src={softDrinksImg} alt="Personalized diet" />
                    </div>
                    <div className="personalized-right">
                        <h3>Your Diet, Your Way</h3>
                        <p>
                            Answer a few questions and get a meal plan tailored to your goals,
                            allergies, and lifestyle. Updated weekly with smart AI suggestions.
                        </p>
                        <ul className="personalized-list">
                            <li>✓ Goal-based plans (weight loss, muscle gain, maintenance)</li>
                            <li>✓ Allergen & preference filters</li>
                            <li>✓ Weekly auto-adjustments</li>
                            <li>✓ Dietitian-approved recipes</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="home-features">
                <h3>Why Choose HealthyLife?</h3>
                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon">
                            <img src={mealIcon} alt="Meal Icon" width="100" />
                        </div>
                        <h4>Smart Meal Plan</h4>
                        <p>Drag-and-drop to balance macros & taste.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <img src={liveTracking} alt="Live Tracking Icon" width="100" />
                        </div>
                        <h4>Live Tracking</h4>
                        <p>Real-time calories, macros, micros.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <img src={robotIcon} alt="AI Insights Icon" width="100" />
                        </div>
                        <h4>AI Insights</h4>
                        <p>Personal tips to improve habits.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <img src={recipeBook} alt="Recipe Hub Icon" width="100" />
                        </div>
                        <h4>Recipe Hub</h4>
                        <p>500+ dietitian-approved meals.</p>
                    </div>

                </div>
            </section>

            <div className="home-curve" />

        </div>
    );
};

export default HomePage;
