import React, { useCallback, useEffect, useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import { approveNotice, getPendingNotices, rejectNotice } from "../../services/noticeService";
import { formatDate } from "../../utils/formatDate";

const NoticeApproval = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadPendingNotices = useCallback(async () => {
    try {
      setError("");
      const response = await getPendingNotices();
      setNotices(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load pending notices.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadPendingNotices(); }, [loadPendingNotices]);

  const handleAction = async (notice, action) => {
    if (action === "reject" && !window.confirm(`Reject “${notice.title}”?`)) return;
    setActionId(notice._id);
    setError("");
    setMessage("");
    try {
      if (action === "approve") await approveNotice(notice._id);
      else await rejectNotice(notice._id);
      setNotices((current) => current.filter((item) => item._id !== notice._id));
      setMessage(action === "approve" ? "Notice approved." : "Notice rejected.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || `Could not ${action} notice.`);
    } finally {
      setActionId("");
    }
  };

  return (
    <div className="notice-approval-page">
      <h2>Notice Approval</h2>
      <p>Review notices submitted by users.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}
      <div className="table-responsive">
        <table className="common-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Category</th>
              <th>Submitted By</th>
              <th>Publish Date</th>
              <th>Approval Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7">Loading pending notices…</td></tr>
            ) : notices.length ? notices.map((notice) => (
              <tr key={notice._id}>
                <td>{notice.title}</td>
                <td>{notice.description}</td>
                <td>{notice.catId?.catgName || "—"}</td>
                <td>{notice.createBy?.name || "—"}</td>
                <td>{formatDate(notice.publishDate)}</td>
                <td>{notice.approvalStatus}</td>
                <td>
                  <button type="button" onClick={() => handleAction(notice, "approve")} disabled={actionId === notice._id} aria-label={`Approve ${notice.title}`}>
                    <FaCheck aria-hidden="true" /> Approve
                  </button>{" "}
                  <button type="button" onClick={() => handleAction(notice, "reject")} disabled={actionId === notice._id} aria-label={`Reject ${notice.title}`}>
                    <FaTimes aria-hidden="true" /> Reject
                  </button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="7">No Pending Notices Found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NoticeApproval;
