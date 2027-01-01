import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getNoticeById } from "../../services/noticeService";
import { saveNotice } from "../../services/savedNoticeService";
import { formatDate } from "../../utils/formatDate";

const NoticeDetails = () => {
  const { id } = useParams();
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getNoticeById(id)
      .then((response) => {
        if (active) setNotice(response.data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load notice.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [id]);

  const handleSave = async () => {
    if (!notice) return;
    setError("");
    setMessage("");
    setSaving(true);
    try {
      await saveNotice(notice._id);
      setMessage("Notice saved.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save notice.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Notice Details</h2>
      {loading && <p>Loading notice…</p>}
      {!loading && error && <div className="alert alert-danger">{error}</div>}
      {!loading && message && <div className="alert alert-success">{message}</div>}
      {!loading && notice && (
        <div className="card">
          <h3>{notice.title}</h3>
          <p><strong>Category:</strong> {notice.catId?.catgName || "—"}</p>
          <p><strong>Description:</strong></p>
          <p>{notice.description}</p>
          <p><strong>Publish Date:</strong> {formatDate(notice.publishDate)}</p>
          <p><strong>Expiry Date:</strong> {formatDate(notice.expiryDate)}</p>
          <button type="button" onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save Notice"}</button>
        </div>
      )}
      <p className="mt-3"><Link to="/user/notices">Back to Notice Board</Link></p>
    </div>
  );
};

export default NoticeDetails;
