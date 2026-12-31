import api from "./api";

// Get All Saved Notices
export const getSavedNotices = async () => {
  const response = await api.get("/saved-notices");
  return response.data;
};

// Save Notice
export const saveNotice = async (noticeId) => {
  const response = await api.post("/saved-notices", {
    noticeId,
  });

  return response.data;
};

// Remove Saved Notice
export const removeSavedNotice = async (id) => {
  const response = await api.delete(`/saved-notices/${id}`);
  return response.data;
};

export default {
  getSavedNotices,
  saveNotice,
  removeSavedNotice,
};