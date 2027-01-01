import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCategories } from "../../services/categoryService";
import { addNotice } from "../../services/noticeService";

const emptyForm = {
  title: "",
  description: "",
  catId: "",
  publishDate: "",
  expiryDate: "",
};

const SubmitNotice = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getAllCategories()
      .then((response) => {
        if (active) {
          setCategories((response.data || []).filter((category) => category.status === "active"));
        }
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
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (formData.expiryDate < formData.publishDate) {
      setError("Expiry date must be on or after the publish date.");
      return;
    }

    try {
      setSubmitting(true);
      await addNotice(formData);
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
      <div className="card">
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Notice Title</label>
            <input id="title" type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="5" required />
          </div>
          <div className="form-group">
            <label htmlFor="catId">Category</label>
            <select id="catId" name="catId" value={formData.catId} onChange={handleChange} disabled={loadingCategories || categories.length === 0} required>
              <option value="">{loadingCategories ? "Loading categories…" : "Select Category"}</option>
              {categories.map((category) => <option key={category._id} value={category._id}>{category.catgName}</option>)}
            </select>
            {!loadingCategories && categories.length === 0 && <p>No active categories are available.</p>}
          </div>
          <div className="form-group">
            <label htmlFor="publishDate">Publish Date</label>
            <input id="publishDate" type="date" name="publishDate" value={formData.publishDate} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="expiryDate">Expiry Date</label>
            <input id="expiryDate" type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting || loadingCategories || categories.length === 0}>
            {submitting ? "Submitting…" : "Submit Notice"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitNotice;
