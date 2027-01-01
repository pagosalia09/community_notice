import React, { useCallback, useEffect, useState } from "react";
import { getNoticeHistory } from "../../services/noticeService";
import { formatDate } from "../../utils/formatDate";

const NoticeHistory = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHistory = useCallback(async () => {
    try {
      setError("");
      const response = await getNoticeHistory();
      setNotices(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load notice history.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadHistory(); }, [loadHistory]);

  return (
    <div className="notice-history-page">
      <h2>Notice History</h2>
      <p>View approved and rejected notices.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="common-table">
          <thead>
            <tr>
              <th>Notice Title</th>
              <th>Created By</th>
              <th>Publish Date</th>
              <th>Expiry Date</th>
              <th>Approval Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5">Loading notice history…</td></tr>
            ) : notices.length ? notices.map((notice) => (
              <tr key={notice._id}>
                <td>{notice.title}</td>
                <td>{notice.createBy?.name || "—"}</td>
                <td>{formatDate(notice.publishDate) || "—"}</td>
                <td>{formatDate(notice.expiryDate) || "—"}</td>
                <td>{notice.approvalStatus}</td>
              </tr>
            )) : (
              <tr><td colSpan="5">No Notice History Found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NoticeHistory;
