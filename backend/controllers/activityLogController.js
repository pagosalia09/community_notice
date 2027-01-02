
const ActivityLog = require("../models/ActivityLog");
const generateResponse = require("../utils/generateResponse");

// View All Activity Logs
const getAllActivityLogs = async (req, res) => {
  try {
    const activityLogs = await ActivityLog.find()
      .populate("adminId", "name email role")
      .sort({ createAt: -1 });

    const adminActivities = activityLogs.filter(
      (activityLog) => activityLog.adminId?.role === "admin"
    );

    return generateResponse(
      res,
      200,
      true,
      "Activity logs fetched successfully",
      adminActivities
    );

  } catch (error) {
    return generateResponse(
      res, 500, false, error.message
    );
  }
};

// View Activity Log Details
const getActivityLogDetails = async (req, res) => {
  try {
    const activityLog = await ActivityLog.findById(req.params.id)
      .populate("adminId", "name email role");

    if (!activityLog || activityLog.adminId?.role !== "admin") {
      return generateResponse(
        res, 404, false, "Activity log not found"
      );
    }

    return generateResponse(
      res,
      200,
      true,
      "Activity log details fetched successfully",
      activityLog
    );

  } catch (error) {
    return generateResponse(
      res, 500, false, error.message
    );
  }
};

module.exports = {
  getAllActivityLogs,
  getActivityLogDetails
};
