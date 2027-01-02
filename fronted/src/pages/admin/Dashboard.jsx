import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaList, FaBullhorn, FaClipboardCheck } from "react-icons/fa";
import { getAdminDashboard } from "../../services/dashboardService";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getAdminDashboard()
      .then((response) => {
        if (active) setData(response.data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load dashboard.");
      });
    return () => { active = false; };
  }, []);

  const dashboardCards = [
    { title: "Total Users", count: data?.totalUsers ?? "—", icon: <FaUsers />, path: "/admin/users" },
    { title: "Total Categories", count: data?.totalCategories ?? "—", icon: <FaList />, path: "/admin/categories" },
    { title: "Total Notices", count: data?.totalNotices ?? "—", icon: <FaBullhorn />, path: "/admin/notices" },
    { title: "Pending Notices", count: data?.pendingNotices ?? "—", icon: <FaClipboardCheck />, path: "/admin/notice-approval" },
  ];

  return (
    <div className="dashboard-page">
      <h2>Admin Dashboard</h2>
      <p>Welcome to Community Notice Board Admin Panel.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="dashboard-cards">
        {dashboardCards.map((card) => (
          <Link className="dashboard-card dashboard-card-link" to={card.path} key={card.title}>
            <div className="dashboard-icon">{card.icon}</div>
            <h3>{card.count}</h3>
            <p>{card.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
