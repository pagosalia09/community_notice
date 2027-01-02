import React from "react";
import { Link } from "react-router-dom";
import { FaFileAlt, FaCheckCircle, FaBell } from "react-icons/fa";
import BrandLogo from "../components/common/BrandLogo";
import Footer from "../components/common/Footer";
import useAuth from "../hooks/useAuth";
import "./Home.css";

const Home = () => {
  const { user } = useAuth();
  const role = user?.role?.toLowerCase();
  const submitPath = role === "user" ? "/user/submit-notice" : role === "admin" ? "/admin/notices" : "/login";
  const reviewPath = role === "admin" ? "/admin/notice-approval" : "/admin-login";
  const browsePath = role === "user" ? "/user/notices" : role === "admin" ? "/admin/notices" : "/login";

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

      <section className="home-how" aria-labelledby="home-how-title">
        <div className="home-how-heading">
          <h2 id="home-how-title">How it works</h2>
          <p>Share important updates and help your community stay informed.</p>
        </div>
        <div className="home-how-grid">
          <Link className="home-step-card" to={submitPath}>
            <span className="home-step-number">01</span>
            <div className="home-step-icon"><FaFileAlt /></div>
            <h3>Submit a notice</h3>
            <p>Write an update and choose the category that fits your notice.</p>
          </Link>
          <Link className="home-step-card" to={reviewPath}>
            <span className="home-step-number">02</span>
            <div className="home-step-icon"><FaCheckCircle /></div>
            <h3>Admin reviews it</h3>
            <p>Each community submission is reviewed before it is published.</p>
          </Link>
          <Link className="home-step-card" to={browsePath}>
            <span className="home-step-number">03</span>
            <div className="home-step-icon"><FaBell /></div>
            <h3>Stay informed</h3>
            <p>Read approved notices and save the updates that matter to you.</p>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
