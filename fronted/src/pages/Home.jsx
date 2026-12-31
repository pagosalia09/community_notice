import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <nav className="home-navbar">
        <h2>Community Notice Board</h2>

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

      <footer className="home-footer">
        <p>© 2026 Community Notice Board. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;