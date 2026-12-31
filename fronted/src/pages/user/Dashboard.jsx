import React from "react";

const Dashboard = () => {
  const dashboardData = [
    {
      title: "Total Notices",
      count: 0,
    },
    {
      title: "Approved Notices",
      count: 0,
    },
    {
      title: "Pending Notices",
      count: 0,
    },
    {
      title: "Saved Notices",
      count: 0,
    },
  ];

  return (
    <div className="container">
      <h2 className="page-title">User Dashboard</h2>

      <div className="dashboard-cards">
        {dashboardData.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.title}</h3>
            <h2>{item.count}</h2>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Welcome to Community Notice Board</h3>
        <p>
          Here you can view notices, submit notices,
          save important notices and manage your profile.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;