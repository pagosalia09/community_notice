import React, { useEffect, useState } from "react";
import { getMyProfile } from "../../services/authService";
import { updateMyProfile } from "../../services/userService";

const emptyProfile = { name: "", email: "", mobile: "", address: "" };

const MyProfile = () => {
  const [profile, setProfile] = useState(emptyProfile);
  const [originalProfile, setOriginalProfile] = useState(emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    getMyProfile()
      .then((response) => {
        if (active) {
          const loadedProfile = response.data || emptyProfile;
          setProfile(loadedProfile);
          setOriginalProfile(loadedProfile);
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load profile.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const handleChange = (event) => {
    setProfile((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setIsEditing(false);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);
    try {
      const response = await updateMyProfile(profile);
      const updatedProfile = response.data || profile;
      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      localStorage.setItem("user", JSON.stringify({ ...storedUser, name: updatedProfile.name, email: updatedProfile.email }));
      setIsEditing(false);
      setMessage("Profile updated successfully.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">My Profile</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}
      {loading ? <p>Loading profile...</p> : (
        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="admin-profile-name">Name</label>
              <input id="admin-profile-name" type="text" name="name" value={profile.name || ""} onChange={handleChange} disabled={!isEditing || saving} required />
            </div>
            <div className="form-group">
              <label htmlFor="admin-profile-email">Email</label>
              <input id="admin-profile-email" type="email" name="email" value={profile.email || ""} disabled />
            </div>
            <div className="form-group">
              <label htmlFor="admin-profile-mobile">Mobile</label>
              <input id="admin-profile-mobile" type="tel" name="mobile" value={profile.mobile || ""} onChange={handleChange} disabled={!isEditing || saving} />
            </div>
            <div className="form-group">
              <label htmlFor="admin-profile-address">Address</label>
              <textarea id="admin-profile-address" name="address" value={profile.address || ""} onChange={handleChange} disabled={!isEditing || saving} />
            </div>
            {isEditing ? (
              <>
                <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</button>{" "}
                <button type="button" onClick={handleCancel} disabled={saving}>Cancel</button>
              </>
            ) : (
              <button type="button" onClick={() => { setMessage(""); setIsEditing(true); }}>Edit Profile</button>
            )}
          </form>
        </div>
      )}
    </div>
  );
};

export default MyProfile;
