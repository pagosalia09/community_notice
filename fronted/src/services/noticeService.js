import api from "./api";

// Get All Approved Notices
export const getAllNotices = async (params = {}) => {
  const response = await api.get("/notices", { params });
  return response.data;
};

// Admin notice management
export const getManagedNotices = async () => {
  const response = await api.get("/admin/notices");
  return response.data;
};

export const updateManagedNotice = async (id, noticeData) => {
  const response = await api.put(`/admin/notices/${id}`, noticeData);
  return response.data;
};

export const deleteManagedNotice = async (id) => {
  const response = await api.delete(`/admin/notices/${id}`);
  return response.data;
};

export const getPendingNotices = async () => {
  const response = await api.get("/notice-approval/pending");
  return response.data;
};

export const approveNotice = async (id) => {
  const response = await api.put(`/notice-approval/approve/${id}`);
  return response.data;
};

export const rejectNotice = async (id) => {
  const response = await api.put(`/notice-approval/reject/${id}`);
  return response.data;
};

export const getNoticeHistory = async () => {
  const response = await api.get("/notice-approval/history");
  return response.data;
};

// Get Notice By ID
export const getNoticeById = async (id) => {
  const response = await api.get(`/notices/${id}`);
  return response.data;
};

// Add Notice
export const addNotice = async (noticeData) => {
  const response = await api.post("/notices", noticeData);
  return response.data;
};

// Update Own Notice
export const updateNotice = async (id, noticeData) => {
  const response = await api.put(`/notices/${id}`, noticeData);
  return response.data;
};

// Delete Own Notice
export const deleteNotice = async (id) => {
  const response = await api.delete(`/notices/${id}`);
  return response.data;
};

// Search Notices
export const searchNotices = async (keyword) => {
  const response = await api.get("/notices/search", {
    params: { keyword },
  });
  return response.data;
};

// Filter Notices
export const filterNotices = async (filters) => {
  const response = await api.get("/notices/filter", {
    params: filters,
  });
  return response.data;
};

// Get My Notices
export const getMyNotices = async () => {
  const response = await api.get("/notices/my-notices");
  return response.data;
};

export default {
  getAllNotices,
  getManagedNotices,
  updateManagedNotice,
  deleteManagedNotice,
  getPendingNotices,
  approveNotice,
  rejectNotice,
  getNoticeHistory,
  getNoticeById,
  addNotice,
  updateNotice,
  deleteNotice,
  searchNotices,
  filterNotices,
  getMyNotices,
};
