import React, { useState } from "react";
import { Link } from "react-router-dom";
import { requestAdminPasswordReset, resetAdminPassword } from "../../services/authService";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);

  const requestReset = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const response = await requestAdminPasswordReset(email.trim());
      if (response.data?.resetToken) {
        setToken(response.data.resetToken);
        setMessage("Development reset token created. It is valid for 15 minutes.");
      } else {
        setMessage(response.message || "If the admin account matches, reset instructions will be provided.");
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not request a password reset.");
    } finally {
      setLoading(false);
    }
  };

  const submitReset = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await resetAdminPassword(token, newPassword);
      setMessage(response.message || "Password reset successfully.");
      setResetComplete(true);
      setToken("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card">
        <h2>Admin Forgot Password</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        {!token && !resetComplete && (
          <form onSubmit={requestReset}>
            <p>Enter the email address for your admin account.</p>
            <div className="form-group">
              <label htmlFor="admin-reset-email">Admin Email</label>
              <input id="admin-reset-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Requesting…" : "Request Reset"}</button>
          </form>
        )}

        {token && !resetComplete && (
          <form onSubmit={submitReset}>
            <div className="form-group">
              <label htmlFor="admin-reset-token">Development Reset Token</label>
              <input id="admin-reset-token" type="text" value={token} onChange={(event) => setToken(event.target.value)} required />
              <small>Local development only. Token expires in 15 minutes.</small>
            </div>
            <div className="form-group">
              <label htmlFor="admin-reset-password">New Password</label>
              <input id="admin-reset-password" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} minLength="6" autoComplete="new-password" required />
            </div>
            <div className="form-group">
              <label htmlFor="admin-reset-confirm">Confirm New Password</label>
              <input id="admin-reset-confirm" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength="6" autoComplete="new-password" required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Resetting…" : "Reset Password"}</button>
          </form>
        )}

        <p className="mt-3 mb-0"><Link to="/admin-login">Back to Admin Login</Link></p>
      </div>
    </div>
  );
};

export default ForgotPassword;
