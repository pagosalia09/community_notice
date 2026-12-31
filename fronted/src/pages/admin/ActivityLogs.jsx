
import React, { useState } from "react";

const ActivityLogs = () => {
  const [logs] = useState([]);

  return (
    <div className="activity-logs-page">
      <h2>Activity Logs</h2>
      <p>View Admin activities and actions.</p>

      <div className="table-responsive">
        <table className="common-table">
          <thead>
            <tr>
              <th>Admin ID</th>
              <th>Action</th>
              <th>Description</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {logs.length > 0 ? (
              logs.map((log) => (
                <tr key={log._id}>
                  <td>{log.adminId}</td>
                  <td>{log.action}</td>
                  <td>{log.description}</td>
                  <td>
                    {log.createdAt
                      ? new Date(log.createdAt).toLocaleString()
                      : "N/A"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Activity Logs Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
