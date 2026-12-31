import React, { useState } from "react";
import { Link } from "react-router-dom";

const MyNotices = () => {
  const [notices, setNotices] = useState([
    {
      _id: "1",
      title: "Water Supply Notice",
      description: "Water supply maintenance notice.",
      approvalStatus: "pending",
      publishDate: "2026-12-30",
    },
    {
      _id: "2",
      title: "Electricity Notice",
      description: "Electricity maintenance notice.",
      approvalStatus: "approved",
      publishDate: "2026-12-29",
    },
  ]);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (confirmDelete) {
      setNotices(notices.filter((notice) => notice._id !== id));
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">My Notices</h2>

      <Link to="/user/submit-notice">
        <button type="button">Submit New Notice</button>
      </Link>

      <div className="card">
        {notices.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Publish Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {notices.map((notice) => (
                <tr key={notice._id}>
                  <td>{notice.title}</td>
                  <td>{notice.publishDate}</td>
                  <td>{notice.approvalStatus}</td>
                  <td>
                    <Link to={`/user/edit-notice/${notice._id}`}>
                      Edit
                    </Link>

                    {" | "}

                    <button
                      type="button"
                      onClick={() => handleDelete(notice._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>You have not submitted any notices yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyNotices;