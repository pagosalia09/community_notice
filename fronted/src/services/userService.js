import api from "./api";

// Get All Users (Admin)
export const getAllUsers = async () => {
  const response = await api.get("/admin/users");
  return response.data;
};

// Get User By ID
export const getUserById = async (id) => {
  const response = await api.get(`/admin/users/${id}`);
  return response.data;
};

// Add User (Admin)
export const addUser = async (userData) => {
  const response = await api.post("/admin/users", userData);
  return response.data;
};

// Update User
export const updateUser = async (id, userData) => {
  const response = await api.put(`/admin/users/${id}`, userData);
  return response.data;
};

// Delete User
export const deleteUser = async (id) => {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
};

// Update My Profile
export const updateMyProfile = async (profileData) => {
  const response = await api.put("/user/profile", profileData);
  return response.data;
};

export default {
  getAllUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
  updateMyProfile,
};
