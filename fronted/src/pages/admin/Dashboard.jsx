
import React from "react";
import {
  FaUsers,
  FaList,
  FaBullhorn,
  FaClipboardCheck
} from "react-icons/fa";

const Dashboard = () => {
  const dashboardCards = [
    {
      title: "Total Users",
      count: 0,
      icon: <FaUsers />
    },
    {
      title: "Total Categories",
      count: 0,
      icon: <FaList />
    },
    {
      title: "Total Notices",
      count: 0,
      icon: <FaBullhorn />
    },
    {
      title: "Pending Notices",
      count: 0,
      icon: <FaClipboardCheck />
    }
  ];

  return (
    <div className="dashboard-page">
      <h2>Admin Dashboard</h2>
      <p>Welcome to Community Notice Board Admin Panel.</p>

      <div className="dashboard-cards">
        {dashboardCards.map((card) => (
          <div className="dashboard-card" key={card.title}>
            <div className="dashboard-icon">{card.icon}</div>
            <h3>{card.count}</h3>
            <p>{card.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
