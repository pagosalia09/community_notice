import React, { useCallback, useEffect, useState } from "react";
import { getAllActivityLogs } from "../../services/activityLogService";
import { formatDateTime } from "../../utils/formatDate";

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLogs = useCallback(async () => {
    try {
      setError("");
      const response = await getAllActivityLogs();
      setLogs(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load activity logs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadLogs(); }, [loadLogs]);

  return (
    <div className="activity-logs-page">
      <h2>Activity Logs</h2>
      <p>View admin activities and actions.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="common-table">
          <thead><tr><th>Admin</th><th>Action</th><th>Description</th><th>Date</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="4">Loading activity logs…</td></tr> : logs.length ? logs.map((log) => (
              <tr key={log._id}>
                <td>{log.adminId?.name || "Unknown admin"}{log.adminId?.email ? ` (${log.adminId.email})` : ""}</td>
                <td>{log.action}</td>
                <td>{log.description}</td>
                <td>{formatDateTime(log.createAt)}</td>
              </tr>
            )) : <tr><td colSpan="4">No Activity Logs Found</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
