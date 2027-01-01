
import api from "./api";

// User Registration
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

// Admin and User Login
export const loginUser = async (loginData) => {
  const response = await api.post("/auth/login", loginData);
  return response.data;
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Change Password
export const changePassword = async (passwordData) => {
  const response = await api.put("/auth/change-password", passwordData);
  return response.data;
};

export const requestAdminPasswordReset = async (email) => {
  const response = await api.post("/auth/admin/forgot-password", { email });
  return response.data;
};

export const resetAdminPassword = async (token, newPassword) => {
  const response = await api.post("/auth/admin/reset-password", { token, newPassword });
  return response.data;
};

// Get My Profile
export const getMyProfile = async () => {
  const response = await api.get("/user/profile");
  return response.data;
};
