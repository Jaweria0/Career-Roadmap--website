import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/landingpage.css";

const LandingPage = ({ isLoggedIn }) => {
    const navigate = useNavigate();
    const [subscribed, setSubscribed] = useState(false);
    const [email, setEmail] = useState("");

    // ✅ FIXED ROUTE
    const handleProfileClick = () => {
        navigate(isLoggedIn ? "/" : "/login");
    };

    const handleSubscribe = () => {
        if (email.trim() === "") {
            alert("Please enter your email.");
            return;
        }
        setSubscribed(true);
    };

    return (
        <div>
            {/* Header */}
            <header className="main-header">
                <div className="header-content">

                    {/* ✅ FIX: use Link instead of <a> */}
                    <Link to="/" className="logo">CareerPath</Link>

                    <nav className="main-nav">
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </nav>

                    <button className="profile-btn" onClick={handleProfileClick}>
                        <i className="fas fa-user-circle"></i> Profile
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <section id="home" className="hero-section full-height">
                <div className="overlay"></div>
                <div className="hero-content">
                    <h1>Your Personalized Career Journey Starts Here.</h1>
                    <p>
                        AI-powered guidance from CV analysis to a step-by-step job recommendation roadmap.
                    </p>
                    <a href="#features" className="cta-button">
                        Explore Features <i className="fas fa-arrow-right"></i>
                    </a>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="content-section">
                <h2 className="section-title">About CareerPath Pro</h2>
                <p className="intro-text">
                    We bridge your current skills and your future career.
                </p>
            </section>

            {/* Features Section */}
            <section id="features" className="content-section features-section">
                <h2 className="section-title">Our Core Features</h2>

                <div className="feature-cards-grid">

                    <div className="card">
                        <h3>CV Generator</h3>
                        <Link to="/cvgenerator" className="card-link">
                            Generate CV
                        </Link>
                    </div>

                    <div className="card">
                        <h3>Career Roadmap</h3>
                        <Link to="/careerroadmap" className="card-link">
                            View Roadmap
                        </Link>
                    </div>

                    <div className="card">
                        <h3>Quiz</h3>
                        <Link to="/quiz" className="card-link">
                            Start Quiz
                        </Link>
                    </div>

                    <div className="card">
                        <h3>Jobs</h3>
                        <Link to="/job" className="card-link">
                            Browse Jobs
                        </Link>
                    </div>

                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="content-section footer-section">
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={subscribed}
                />
                <button onClick={handleSubscribe} disabled={subscribed}>
                    {subscribed ? "Subscribed" : "Subscribe"}
                </button>
            </section>
        </div>
    );
};

export default LandingPage;
