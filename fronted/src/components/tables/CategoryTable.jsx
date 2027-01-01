
import React from "react";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

const CategoryTable = ({
  categories = [],
  onView,
  onEdit,
  onDelete
}) => {
  return (
    <div className="table-responsive">
      <table className="common-table">
        <thead>
          <tr>
            <th>Category Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.length > 0 ? (
            categories.map((category) => (
              <tr key={category._id}>
                <td>{category.catgName}</td>
                <td>{category.description?.trim() || "No description provided"}</td>
                <td>{category.status}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => onView(category)}
                    title="View"
                    aria-label={`View ${category.catgName}`}
                  >
                    <FaEye aria-hidden="true" /> View
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit(category)}
                    title="Edit"
                    aria-label={`Edit ${category.catgName}`}
                  >
                    <FaEdit aria-hidden="true" /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(category._id)}
                    title="Delete"
                    aria-label={`Delete ${category.catgName}`}
                  >
                    <FaTrash aria-hidden="true" /> Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No Categories Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryTable;
