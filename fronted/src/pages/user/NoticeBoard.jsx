import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../../components/common/SearchBar";
import { getAllNotices } from "../../services/noticeService";
import { saveNotice } from "../../services/savedNoticeService";
import { formatDate } from "../../utils/formatDate";

const NoticeBoard = () => {
  const [search, setSearch] = useState("");
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [noticeMessage, setNoticeMessage] = useState("");
  const [savingId, setSavingId] = useState("");

  useEffect(() => {
    let active = true;
    getAllNotices()
      .then((response) => {
        if (active) setNotices(response.data || []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load notices.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const filteredNotices = notices.filter((notice) =>
    `${notice.title} ${notice.description}`.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async (notice) => {
    setSavingId(notice._id);
    setError("");
    setNoticeMessage("");
    try {
      await saveNotice(notice._id);
      setNoticeMessage(`Saved “${notice.title}”.`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save notice.");
    } finally {
      setSavingId("");
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Notice Board</h2>
      <SearchBar value={search} onChange={setSearch} placeholder="Search notices..." />
      {error && <div className="alert alert-danger">{error}</div>}
      {noticeMessage && <div className="alert alert-success">{noticeMessage}</div>}
      {loading ? <p>Loading notices…</p> : (
        <div className="notice-list">
          {filteredNotices.length ? filteredNotices.map((notice) => (
            <div className="card" key={notice._id}>
              <h3>{notice.title}</h3>
              <p>{notice.description}</p>
              <p><strong>Category:</strong> {notice.catId?.catgName || "—"}</p>
              <p><strong>Publish Date:</strong> {formatDate(notice.publishDate)}</p>
              <Link to={`/user/notice/${notice._id}`}>View Details</Link>
              {" "}
              <button type="button" onClick={() => handleSave(notice)} disabled={savingId === notice._id}>
                {savingId === notice._id ? "Saving…" : "Save Notice"}
              </button>
            </div>
          )) : <p>No notices found.</p>}
        </div>
      )}
    </div>
  );
};

export default NoticeBoard;
