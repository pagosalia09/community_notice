
import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaList,
  FaBullhorn,
  FaClipboardCheck,
  FaHistory,
  FaUser,
  FaBell,
  FaKey,
  FaBookmark
} from "react-icons/fa";

const Sidebar = ({ role = "user" }) => {
  const adminMenu = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FaHome /> },
    { name: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
    { name: "Manage Categories", path: "/admin/categories", icon: <FaList /> },
    { name: "Manage Notices", path: "/admin/notices", icon: <FaBullhorn /> },
    { name: "Notice Approval", path: "/admin/notice-approval", icon: <FaClipboardCheck /> },
    { name: "Notice History", path: "/admin/notice-history", icon: <FaHistory /> },
    { name: "Activity Logs", path: "/admin/activity-logs", icon: <FaClipboardCheck /> },
    { name: "Notifications", path: "/admin/notifications", icon: <FaBell /> },
    { name: "My Profile", path: "/admin/profile", icon: <FaUser /> },
    { name: "Change Password", path: "/admin/change-password", icon: <FaKey /> }
  ];

  const userMenu = [
    { name: "Dashboard", path: "/user/dashboard", icon: <FaHome /> },
    { name: "Notice Board", path: "/user/notices", icon: <FaBullhorn /> },
    { name: "Submit Notice", path: "/user/submit-notice", icon: <FaClipboardCheck /> },
    { name: "My Notices", path: "/user/my-notices", icon: <FaHistory /> },
    { name: "Saved Notices", path: "/user/saved-notices", icon: <FaBookmark /> },
    { name: "Notifications", path: "/user/notifications", icon: <FaBell /> },
    { name: "My Profile", path: "/user/profile", icon: <FaUser /> },
    { name: "Change Password", path: "/user/change-password", icon: <FaKey /> }
  ];

  const menuItems = role === "admin" ? adminMenu : userMenu;

  return (
    <aside className="main-sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path}>
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
