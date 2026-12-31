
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
                <td>{category.description}</td>
                <td>{category.status}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => onView(category)}
                    title="View"
                  >
                    <FaEye />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit(category)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(category._id)}
                    title="Delete"
                  >
                    <FaTrash />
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
