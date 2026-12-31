
import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaList,
  FaBullhorn,
  FaClipboardCheck,
  FaHistory,
  FaUser
} from "react-icons/fa";

const Sidebar = ({ role = "user" }) => {
  const adminMenu = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FaHome /> },
    { name: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
    { name: "Manage Categories", path: "/admin/categories", icon: <FaList /> },
    { name: "Manage Notices", path: "/admin/notices", icon: <FaBullhorn /> },
    { name: "Notice Approval", path: "/admin/approval", icon: <FaClipboardCheck /> },
    { name: "Notice History", path: "/admin/history", icon: <FaHistory /> },
    { name: "My Profile", path: "/admin/profile", icon: <FaUser /> }
  ];

  const userMenu = [
    { name: "Dashboard", path: "/user/dashboard", icon: <FaHome /> },
    { name: "Notice Board", path: "/user/noticeboard", icon: <FaBullhorn /> },
    { name: "Submit Notice", path: "/user/submit-notice", icon: <FaClipboardCheck /> },
    { name: "My Profile", path: "/user/profile", icon: <FaUser /> }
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
