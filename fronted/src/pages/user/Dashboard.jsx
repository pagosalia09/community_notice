import React, { useEffect, useState } from "react";
import { getUserDashboard } from "../../services/dashboardService";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getUserDashboard()
      .then((response) => {
        if (active) setData(response.data);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || "Could not load dashboard.");
        }
      });
    return () => { active = false; };
  }, []);

  const dashboardData = [
    { title: "Total Notices", count: data?.totalNotices ?? "—" },
    { title: "My Notices", count: data?.myNotices ?? "—" },
    { title: "Saved Notices", count: data?.savedNotices ?? "—" },
  ];

  return (
    <div className="container">
      <h2 className="page-title">User Dashboard</h2>
      {error && <div className="alert alert-danger">{error}</div>}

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
