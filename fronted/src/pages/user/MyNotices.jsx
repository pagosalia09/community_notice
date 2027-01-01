import React, { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { deleteNotice, getMyNotices } from "../../services/noticeService";
import { formatDate } from "../../utils/formatDate";

const MyNotices = () => {
  const location = useLocation();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(location.state?.noticeSubmitted ? "Notice submitted and sent for approval." : "");

  const loadNotices = useCallback(async () => {
    try {
      setError("");
      const response = await getMyNotices();
      setNotices(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load your notices.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadNotices(); }, [loadNotices]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this notice?")) return;
    setError("");
    setMessage("");
    try {
      await deleteNotice(id);
      setNotices((current) => current.filter((notice) => notice._id !== id));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete notice.");
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">My Notices</h2>
      <p><Link className="btn btn-primary" to="/user/submit-notice">Submit New Notice</Link></p>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="card">
        {loading ? <p>Loading notices…</p> : notices.length ? (
          <div className="table-responsive">
            <table className="data-table">
              <thead><tr><th>Title</th><th>Publish Date</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>{notices.map((notice) => (
                <tr key={notice._id}>
                  <td>{notice.title}</td>
                  <td>{formatDate(notice.publishDate)}</td>
                  <td>{notice.approvalStatus}</td>
                  <td>{notice.approvalStatus !== "approved" && <button type="button" onClick={() => handleDelete(notice._id)}>Delete</button>}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <p>You have not submitted any notices yet.</p>}
      </div>
    </div>
  );
};

export default MyNotices;
