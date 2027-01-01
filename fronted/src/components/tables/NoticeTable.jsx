
import React from "react";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

const NoticeTable = ({
  notices = [],
  onView,
  onEdit,
  onDelete
}) => {
  return (
    <div className="table-responsive">
      <table className="common-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Publish Date</th>
            <th>Expiry Date</th>
            <th>Approval Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {notices.length > 0 ? (
            notices.map((notice) => (
              <tr key={notice._id}>
                <td>{notice.title}</td>
                <td>{notice.catId?.catgName || "N/A"}</td>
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

                <td>
                  <button
                    type="button"
                    onClick={() => onView(notice)}
                    title="View"
                    aria-label={`View ${notice.title}`}
                  >
                    <FaEye aria-hidden="true" /> View
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit(notice)}
                    title="Edit"
                    aria-label={`Edit ${notice.title}`}
                  >
                    <FaEdit aria-hidden="true" /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(notice._id)}
                    title="Delete"
                    aria-label={`Delete ${notice.title}`}
                  >
                    <FaTrash aria-hidden="true" /> Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No Notices Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default NoticeTable;
