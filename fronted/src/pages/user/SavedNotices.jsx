import React, { useState } from "react";
import { Link } from "react-router-dom";

const SavedNotices = () => {
  const [savedNotices, setSavedNotices] = useState([
    {
      _id: "1",
      noticeId: "101",
      title: "Water Supply Notice",
      description: "Water supply will remain closed tomorrow.",
      category: "Water Supply",
      publishDate: "2026-12-30",
    },
    {
      _id: "2",
      noticeId: "102",
      title: "Electricity Notice",
      description: "Electricity maintenance work is scheduled.",
      category: "Electricity",
      publishDate: "2026-12-29",
    },
  ]);

  const handleRemove = (id) => {
    const confirmRemove = window.confirm(
      "Remove this notice from saved notices?"
    );

    if (confirmRemove) {
      setSavedNotices(
        savedNotices.filter((notice) => notice._id !== id)
      );
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Saved Notices</h2>

      <div className="notice-list">
        {savedNotices.length > 0 ? (
          savedNotices.map((notice) => (
            <div className="card" key={notice._id}>
              <h3>{notice.title}</h3>

              <p>{notice.description}</p>

              <p>
                <strong>Category:</strong> {notice.category}
              </p>

              <p>
                <strong>Publish Date:</strong> {notice.publishDate}
              </p>

              <Link to={`/user/notice/${notice.noticeId}`}>
                View Details
              </Link>

              {" | "}

              <button
                type="button"
                onClick={() => handleRemove(notice._id)}
              >
                Remove
              </button>
            </div>
          ))
        ) : (
          <p>No saved notices found.</p>
        )}
      </div>
    </div>
  );
};

export default SavedNotices;