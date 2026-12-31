import api from "./api";

// Get All Activity Logs (Admin)
export const getAllActivityLogs = async () => {
  const response = await api.get("/activity-logs");
  return response.data;
};

export default {
  getAllActivityLogs,
};