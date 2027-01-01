import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo";
import Footer from "../components/common/Footer";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <nav className="home-navbar">
        <Link to="/" className="home-brand"><BrandLogo /></Link>

        <div className="home-nav-links">
          <Link to="/login">User Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/admin-login">Admin Login</Link>
        </div>
      </nav>

      <section className="home-hero">
        <div className="home-content">
          <h1>Welcome to Community Notice Board</h1>

          <p>
            Stay updated with the latest community notices and important
            announcements in one place.
          </p>

          <div className="home-buttons">
            <Link to="/login" className="home-btn primary-btn">
              User Login
            </Link>

            <Link to="/register" className="home-btn secondary-btn">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
