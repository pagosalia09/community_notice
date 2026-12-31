
import React, { useState } from "react";

const NoticeHistory = () => {
  const [notices] = useState([]);

  return (
    <div className="notice-history-page">
      <h2>Notice History</h2>
      <p>View the history of submitted and reviewed notices.</p>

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
            {notices.length > 0 ? (
              notices.map((notice) => (
                <tr key={notice._id}>
                  <td>{notice.title}</td>
                  <td>{notice.createBy?.name || "N/A"}</td>
                  <td>
                    {notice.publishDate
                      ? new Date(notice.publishDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>
                    {notice.expiryDate
                      ? new Date(notice.expiryDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>{notice.approvalStatus}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Notice History Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NoticeHistory;
