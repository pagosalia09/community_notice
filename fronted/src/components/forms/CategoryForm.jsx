
import React, { useState } from "react";

const CategoryForm = ({
  initialData = {},
  onSubmit,
  isEdit = false
}) => {
  const [formData, setFormData] = useState({
    catgName: initialData.catgName || "",
    description: initialData.description || "",
    status: initialData.status || "active"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{isEdit ? "Edit Category" : "Add Category"}</h3>

      <label>Category Name</label>
      <input
        type="text"
        name="catgName"
        value={formData.catgName}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Status</label>
      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      <button type="submit">
        {isEdit ? "Update Category" : "Add Category"}
      </button>
    </form>
  );
};

export default CategoryForm;
