import React, { useState } from "react";

const SubmitNotice = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    catId: "",
    publishDate: "",
    expiryDate: "",
  });

  // Temporary categories - પછી Category API સાથે connect કરીશું.
  const categories = [
    { _id: "1", catgName: "Water Supply" },
    { _id: "2", catgName: "Electricity" },
    { _id: "3", catgName: "General Notice" },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.expiryDate < formData.publishDate) {
      alert("Expiry Date cannot be before Publish Date!");
      return;
    }

    console.log("Submitted Notice:", formData);

    alert("Notice submitted successfully! Waiting for Admin Approval.");

    setFormData({
      title: "",
      description: "",
      catId: "",
      publishDate: "",
      expiryDate: "",
    });
  };

  return (
    <div className="container">
      <h2 className="page-title">Submit Notice</h2>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Notice Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              name="catId"
              value={formData.catId}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.catgName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Publish Date</label>
            <input
              type="date"
              name="publishDate"
              value={formData.publishDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Expiry Date</label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Submit Notice</button>
        </form>
      </div>
    </div>
  );
};

export default SubmitNotice;