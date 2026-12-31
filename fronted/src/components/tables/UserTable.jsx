
import React from "react";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

const UserTable = ({
  users = [],
  onView,
  onEdit,
  onDelete
}) => {
  return (
    <div className="table-responsive">
      <table className="common-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.mobile}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => onView(user)}
                    title="View"
                  >
                    <FaEye />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit(user)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(user._id)}
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No Users Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
