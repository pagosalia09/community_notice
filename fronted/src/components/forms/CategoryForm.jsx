import React, { useState } from "react";

const CategoryForm = ({ initialData = {}, onSubmit, onCancel, isEdit = false, saving = false }) => {
  const [formData, setFormData] = useState({
    catgName: initialData.catgName || "",
    description: initialData.description || "",
    status: initialData.status || "active",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="notice-form category-form" onSubmit={handleSubmit}>
      <div className="notice-form-heading">
        <h3>{isEdit ? "Edit Category" : "Add Category"}</h3>
        <p>Enter a category name and choose whether it is active.</p>
      </div>

      <div className="notice-form-grid">
        <div className="form-group notice-form-full">
          <label htmlFor="category-name">Category Name</label>
          <input
            id="category-name"
            type="text"
            name="catgName"
            value={formData.catgName}
            onChange={handleChange}
            placeholder="e.g. Water Supply"
            required
          />
        </div>

        <div className="form-group notice-form-full">
          <label htmlFor="category-description">Description</label>
          <textarea
            id="category-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Briefly describe what notices belong in this category"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category-status">Status</label>
          <select id="category-status" name="status" value={formData.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="notice-form-actions category-form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={saving}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Category"}
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;
