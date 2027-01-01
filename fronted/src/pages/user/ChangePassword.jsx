import React, { useState } from "react";
import { changePassword } from "../../services/authService";

const emptyForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

const ChangePassword = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (formData.newPassword !== formData.confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setSaving(true);
    try {
      const response = await changePassword({ oldPassword: formData.currentPassword, newPassword: formData.newPassword });
      setMessage(response.message || "Password changed successfully.");
      setFormData(emptyForm);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not change password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Change Password</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="user-current-password">Current Password</label>
            <input id="user-current-password" type="password" name="currentPassword" value={formData.currentPassword} onChange={handleChange} autoComplete="current-password" required />
          </div>
          <div className="form-group">
            <label htmlFor="user-new-password">New Password</label>
            <input id="user-new-password" type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} minLength="6" autoComplete="new-password" required />
          </div>
          <div className="form-group">
            <label htmlFor="user-confirm-password">Confirm New Password</label>
            <input id="user-confirm-password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} minLength="6" autoComplete="new-password" required />
          </div>
          <button type="submit" disabled={saving}>{saving ? "Saving…" : "Change Password"}</button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
