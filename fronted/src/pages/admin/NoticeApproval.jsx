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
    if (action === "reject" && !window.confirm(`Reject "${notice.title}"?`)) return;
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
    <section className="notice-approval-page">
      <header className="notice-approval-heading">
        <div>
          <h2>Notice Approval</h2>
          <p>Review user submissions and approve or reject each notice.</p>
        </div>
        <span className="notice-pending-count">{notices.length} pending</span>
      </header>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {message && <div className="alert alert-success" role="status">{message}</div>}

      {loading ? (
        <div className="notice-approval-empty">Loading pending notices…</div>
      ) : notices.length ? (
        <div className="notice-approval-list">
          {notices.map((notice) => (
            <article className="notice-review-card" key={notice._id}>
              <div className="notice-review-main">
                <div className="notice-review-title-row">
                  <h3>{notice.title}</h3>
                  <span className="notice-pending-badge">Pending</span>
                </div>
                <p className="notice-review-description">{notice.description}</p>
                <dl className="notice-review-meta">
                  <div><dt>Category</dt><dd>{notice.catId?.catgName || "—"}</dd></div>
                  <div><dt>Submitted by</dt><dd>{notice.createBy?.name || "—"}</dd></div>
                  <div><dt>Publish date</dt><dd>{formatDate(notice.publishDate) || "—"}</dd></div>
                </dl>
              </div>
              <div className="notice-review-actions">
                <button type="button" className="btn btn-primary" onClick={() => handleAction(notice, "approve")} disabled={Boolean(actionId)} aria-label={`Approve ${notice.title}`}>
                  <FaCheck aria-hidden="true" /> {actionId === notice._id ? "Working…" : "Approve"}
                </button>
                <button type="button" className="btn notice-reject-btn" onClick={() => handleAction(notice, "reject")} disabled={Boolean(actionId)} aria-label={`Reject ${notice.title}`}>
                  <FaTimes aria-hidden="true" /> Reject
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="notice-approval-empty">
          <h3>All caught up</h3>
          <p>There are no notices waiting for approval.</p>
        </div>
      )}
    </section>
  );
};

export default NoticeApproval;
