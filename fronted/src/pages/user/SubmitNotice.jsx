import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCategories } from "../../services/categoryService";
import { addNotice } from "../../services/noticeService";

const formatInputDate = (date) =>
  `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;

const parseInputDate = (value) => {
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

const getInitialForm = () => {
  const publish = new Date();
  const expiry = new Date(publish);
  expiry.setDate(expiry.getDate() + 7);
  return { title: "", description: "", catId: "", publishDate: formatInputDate(publish), expiryDate: formatInputDate(expiry) };
};

const SubmitNotice = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(getInitialForm);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getAllCategories()
      .then((response) => {
        if (active) setCategories((response.data || []).filter((category) => category.status === "active"));
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load categories.");
      })
      .finally(() => {
        if (active) setLoadingCategories(false);
      });
    return () => { active = false; };
  }, []);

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const publishDate = parseInputDate(formData.publishDate);
    const expiryDate = parseInputDate(formData.expiryDate);
    if (!publishDate || !expiryDate) {
      setError("Enter both dates in DD/MM/YYYY format.");
      return;
    }
    if (expiryDate < publishDate) {
      setError("Expiry date must be on or after the publish date.");
      return;
    }

    try {
      setSubmitting(true);
      await addNotice({ ...formData, publishDate, expiryDate });
      navigate("/user/my-notices", { state: { noticeSubmitted: true } });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not submit notice.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Submit Notice</h2>
      <form className="notice-form" onSubmit={handleSubmit}>
        <div className="notice-form-heading">
          <h3>Notice Details</h3>
          <p>Share an update with your community. Your notice will be sent for admin approval.</p>
        </div>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <div className="notice-form-grid">
          <div className="form-group notice-form-full">
            <label htmlFor="title">Notice Title</label>
            <input id="title" type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Enter a clear title" required />
          </div>
          <div className="form-group notice-form-full">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="5" placeholder="Write the full notice here" required />
          </div>
          <div className="form-group">
            <label htmlFor="catId">Category</label>
            <select id="catId" name="catId" value={formData.catId} onChange={handleChange} disabled={loadingCategories || categories.length === 0} required>
              <option value="">{loadingCategories ? "Loading categories…" : "Select category"}</option>
              {categories.map((category) => <option key={category._id} value={category._id}>{category.catgName}</option>)}
            </select>
            {!loadingCategories && categories.length === 0 && <small className="notice-date-help">No active categories are available.</small>}
          </div>
          <div className="form-group">
            <label htmlFor="publishDate">Publish Date</label>
            <input id="publishDate" type="text" name="publishDate" value={formData.publishDate} onChange={handleChange} placeholder="DD/MM/YYYY" inputMode="numeric" maxLength="10" pattern="\d{2}/\d{2}/\d{4}" required />
            <small className="notice-date-help">Date / Month / Year</small>
          </div>
          <div className="form-group">
            <label htmlFor="expiryDate">Expiry Date</label>
            <input id="expiryDate" type="text" name="expiryDate" value={formData.expiryDate} onChange={handleChange} placeholder="DD/MM/YYYY" inputMode="numeric" maxLength="10" pattern="\d{2}/\d{2}/\d{4}" required />
            <small className="notice-date-help">Date / Month / Year</small>
          </div>
        </div>
        <div className="notice-form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting || loadingCategories || categories.length === 0}>
            {submitting ? "Submitting…" : "Submit Notice"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitNotice;
