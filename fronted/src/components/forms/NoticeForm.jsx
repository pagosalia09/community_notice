import React, { useState } from "react";

const formatDateInput = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
};

const formatLocalDateInput = (date) =>
  `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;

const parseDateInput = (value) => {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const [, dayText, monthText, yearText] = match;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return `${yearText}-${monthText}-${dayText}`;
};

const getInitialDates = (initialData) => {
  if (initialData.publishDate || initialData.expiryDate) {
    return {
      publishDate: formatDateInput(initialData.publishDate),
      expiryDate: formatDateInput(initialData.expiryDate),
    };
  }
  const publish = new Date();
  const expiry = new Date(publish);
  expiry.setDate(expiry.getDate() + 7);
  return { publishDate: formatLocalDateInput(publish), expiryDate: formatLocalDateInput(expiry) };
};

const NoticeForm = ({ initialData = {}, categories = [], onSubmit, isEdit = false }) => {
  const [formData, setFormData] = useState(() => ({
    title: initialData.title || "",
    description: initialData.description || "",
    catId: initialData.catId?._id || initialData.catId || "",
    ...getInitialDates(initialData),
  }));
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === "publishDate" || name === "expiryDate") {
      const digits = value.replace(/\D/g, "").slice(0, 8);
      const formatted = digits.length > 4
        ? `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
        : digits.length > 2
          ? `${digits.slice(0, 2)}/${digits.slice(2)}`
          : digits;
      setFormData((current) => ({ ...current, [name]: formatted }));
    } else {
      setFormData((current) => ({ ...current, [name]: value }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    const publishDate = parseDateInput(formData.publishDate);
    const expiryDate = parseDateInput(formData.expiryDate);
    if (!publishDate || !expiryDate) {
      setError("Enter both dates in DD/MM/YYYY format.");
      return;
    }
    if (expiryDate < publishDate) {
      setError("Expiry date must be on or after the publish date.");
      return;
    }
    onSubmit({ ...formData, publishDate, expiryDate });
  };

  return (
    <form className="notice-form" onSubmit={handleSubmit}>
      <div className="notice-form-heading">
        <h3>{isEdit ? "Edit Notice" : "Add Notice"}</h3>
        <p>Enter notice details and set when it should be visible.</p>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="notice-form-grid">
        <div className="form-group notice-form-full">
          <label htmlFor="notice-title">Notice Title</label>
          <input id="notice-title" type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Enter a clear title" required />
        </div>

        <div className="form-group">
          <label htmlFor="notice-category">Category</label>
          <select id="notice-category" name="catId" value={formData.catId} onChange={handleChange} required>
            <option value="">Select category</option>
            {categories.map((category) => <option key={category._id} value={category._id}>{category.catgName}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="notice-publish-date">Publish Date</label>
          <input id="notice-publish-date" type="text" name="publishDate" value={formData.publishDate} onChange={handleChange} placeholder="DD/MM/YYYY" inputMode="numeric" maxLength="10" pattern="\d{2}/\d{2}/\d{4}" required />
          <small className="notice-date-help">Date / Month / Year</small>
        </div>

        <div className="form-group">
          <label htmlFor="notice-expiry-date">Expiry Date</label>
          <input id="notice-expiry-date" type="text" name="expiryDate" value={formData.expiryDate} onChange={handleChange} placeholder="DD/MM/YYYY" inputMode="numeric" maxLength="10" pattern="\d{2}/\d{2}/\d{4}" required />
          <small className="notice-date-help">Date / Month / Year</small>
        </div>

        <div className="form-group notice-form-full">
          <label htmlFor="notice-description">Description</label>
          <textarea id="notice-description" name="description" value={formData.description} onChange={handleChange} rows="5" placeholder="Write the full notice here" required />
        </div>
      </div>

      <div className="notice-form-actions">
        <button type="submit" className="btn btn-primary">{isEdit ? "Save Changes" : "Add Notice"}</button>
      </div>
    </form>
  );
};

export default NoticeForm;
