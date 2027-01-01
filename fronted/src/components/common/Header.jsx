
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBell, FaSignOutAlt } from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import BrandLogo from "./BrandLogo";

const Header = ({ userName }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();

    if (user?.role?.toLowerCase() === "admin") {
      navigate("/admin-login");
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="main-header">
      <div className="header-logo">
        <Link to="/">
          <BrandLogo compact />
        </Link>
      </div>

      <div className="header-right">
        <button
          className="header-icon"
          title="Notifications"
          onClick={() =>
            navigate(
              user?.role?.toLowerCase() === "admin"
                ? "/admin/notifications"
                : "/user/notifications"
            )
          }
        >
          <FaBell />
        </button>

        <span className="header-username">
          {userName || user?.name || "User"}
        </span>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
