
import React, { useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";

const NoticeApproval = () => {
  const [notices, setNotices] = useState([]);

  const handleApprove = (id) => {
    setNotices((prev) =>
      prev.map((notice) =>
        notice._id === id
          ? { ...notice, approvalStatus: "approved" }
          : notice
      )
    );
  };

  const handleReject = (id) => {
    setNotices((prev) =>
      prev.map((notice) =>
        notice._id === id
          ? { ...notice, approvalStatus: "rejected" }
          : notice
      )
    );
  };

  return (
    <div className="notice-approval-page">
      <h2>Notice Approval</h2>
      <p>Review notices submitted by users.</p>

      <div className="table-responsive">
        <table className="common-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Approval Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {notices.length > 0 ? (
              notices
                .filter((notice) => notice.approvalStatus === "pending")
                .map((notice) => (
                  <tr key={notice._id}>
                    <td>{notice.title}</td>
                    <td>{notice.description}</td>
                    <td>{notice.approvalStatus}</td>

                    <td>
                      <button
                        type="button"
                        onClick={() => handleApprove(notice._id)}
                        title="Approve"
                      >
                        <FaCheck />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReject(notice._id)}
                        title="Reject"
                      >
                        <FaTimes />
                      </button>
                    </td>
                  </tr>
                ))
            ) : (
              <tr>
                <td colSpan="4">No Pending Notices Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NoticeApproval;
