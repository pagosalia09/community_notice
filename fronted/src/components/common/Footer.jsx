import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import BrandLogo from "./BrandLogo";

const currentYear = new Date().getFullYear();

const Footer = () => {
  const { user } = useAuth();
  const isAdmin = user?.role?.toLowerCase() === "admin";
  const links = isAdmin
    ? [
        ["Dashboard", "/admin/dashboard"],
        ["Manage Notices", "/admin/notices"],
        ["Notice Approval", "/admin/notice-approval"],
        ["Activity Logs", "/admin/activity-logs"],
      ]
    : user
      ? [
          ["Dashboard", "/user/dashboard"],
          ["Notice Board", "/user/notices"],
          ["My Notices", "/user/my-notices"],
          ["Notifications", "/user/notifications"],
        ]
      : [
          ["Home", "/"],
          ["User Login", "/login"],
          ["Register", "/register"],
          ["Admin Login", "/admin-login"],
        ];

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <Link to="/" aria-label="Community Notice Board home">
            <BrandLogo compact light />
          </Link>
          <p>Community updates, all in one place.</p>
        </div>
        <nav className="site-footer-links" aria-label="Footer navigation">
          <h3>Quick links</h3>
          {links.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
        </nav>
      </div>
      <div className="site-footer-bottom">
        <span>© {currentYear} Community Notice Board</span>
      </div>
    </footer>
  );
};

export default Footer;
