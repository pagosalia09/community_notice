import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSavedNotices, removeSavedNotice } from "../../services/savedNoticeService";
import { formatDate } from "../../utils/formatDate";

const SavedNotices = () => {
  const [savedNotices, setSavedNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSaved = useCallback(async () => {
    try {
      setError("");
      const response = await getSavedNotices();
      setSavedNotices(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load saved notices.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadSaved(); }, [loadSaved]);

  const handleRemove = async (savedId) => {
    if (!window.confirm("Remove this notice from saved notices?")) return;
    try {
      await removeSavedNotice(savedId);
      setSavedNotices((current) => current.filter((item) => item._id !== savedId));
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not remove saved notice.");
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Saved Notices</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? <p>Loading saved notices…</p> : savedNotices.length ? (
        <div className="notice-list">
          {savedNotices.map((saved) => {
            const notice = saved.noticeId;
            if (!notice) return null;
            return (
              <article className="card" key={saved._id}>
                <h3>{notice.title}</h3>
                <p>{notice.description}</p>
                <p><strong>Category:</strong> {notice.catId?.catgName || "—"}</p>
                <p><strong>Publish Date:</strong> {formatDate(notice.publishDate)}</p>
                <Link to={`/user/notice/${notice._id}`}>View Details</Link>{" "}
                <button type="button" onClick={() => handleRemove(saved._id)}>Remove</button>
              </article>
            );
          })}
        </div>
      ) : <p>No saved notices found.</p>}
    </div>
  );
};

export default SavedNotices;
