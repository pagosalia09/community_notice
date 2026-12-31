import api from "./api";

// Get All Approved Notices
export const getAllNotices = async (params = {}) => {
  const response = await api.get("/notices", { params });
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
  getNoticeById,
  addNotice,
  updateNotice,
  deleteNotice,
  searchNotices,
  filterNotices,
  getMyNotices,
};