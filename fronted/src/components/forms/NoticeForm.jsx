
import React, { useState } from "react";

const NoticeForm = ({
  initialData = {},
  categories = [],
  onSubmit,
  isEdit = false
}) => {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    catId: initialData.catId?._id || initialData.catId || "",
    publishDate: initialData.publishDate
      ? initialData.publishDate.slice(0, 10)
      : "",
    expiryDate: initialData.expiryDate
      ? initialData.expiryDate.slice(0, 10)
      : ""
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
      <h3>{isEdit ? "Edit Notice" : "Submit Notice"}</h3>

      <label>Notice Title</label>
      <input
        type="text"
        name="title"
        value={formData.title}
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

      <label>Category</label>
      <select
        name="catId"
        value={formData.catId}
        onChange={handleChange}
        required
      >
        <option value="">Select Category</option>

        {categories.map((category) => (
          <option
            key={category._id}
            value={category._id}
          >
            {category.catgName}
          </option>
        ))}
      </select>

      <label>Publish Date</label>
      <input
        type="date"
        name="publishDate"
        value={formData.publishDate}
        onChange={handleChange}
        required
      />

      <label>Expiry Date</label>
      <input
        type="date"
        name="expiryDate"
        value={formData.expiryDate}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {isEdit ? "Update Notice" : "Submit Notice"}
      </button>
    </form>
  );
};

export default NoticeForm;
