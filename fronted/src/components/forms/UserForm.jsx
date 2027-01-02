import React, { useState } from "react";

const UserForm = ({ initialData = {}, onSubmit, onCancel, isEdit = false, saving = false }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || "",
    email: initialData.email || "",
    password: "",
    mobile: initialData.mobile || "",
    address: initialData.address || "",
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
    <form className="notice-form user-form" onSubmit={handleSubmit}>
      <div className="notice-form-heading">
        <h3>{isEdit ? "Edit User" : "Add User"}</h3>
        <p>{isEdit ? "Update this user's account details." : "Enter the new user's account and contact details."}</p>
      </div>

      <div className="notice-form-grid">
        <div className="form-group">
          <label htmlFor="user-name">Name</label>
          <input id="user-name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter full name" autoComplete="name" required />
        </div>

        <div className="form-group">
          <label htmlFor="user-email">Email</label>
          <input id="user-email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="name@example.com" autoComplete="email" required />
        </div>

        {!isEdit && (
          <div className="form-group">
            <label htmlFor="user-password">Password</label>
            <input id="user-password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Create a password" autoComplete="new-password" required />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="user-mobile">Mobile</label>
          <input id="user-mobile" type="tel" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Enter mobile number" autoComplete="tel" required />
        </div>

        <div className="form-group notice-form-full">
          <label htmlFor="user-address">Address</label>
          <textarea id="user-address" name="address" value={formData.address} onChange={handleChange} rows="4" placeholder="Enter full address" autoComplete="street-address" required />
        </div>

        <div className="form-group">
          <label htmlFor="user-status">Status</label>
          <select id="user-status" name="status" value={formData.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="notice-form-actions category-form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={saving}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save Changes" : "Add User"}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
