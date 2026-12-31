
const ActivityLog = require("../models/ActivityLog");

const generateActivityLog = async (adminId, action, description) => {
  try {
    await ActivityLog.create({
      adminId,
      action,
      description
    });
  } catch (error) {
    console.error("Activity Log Error:", error.message);
  }
};

module.exports = generateActivityLog;
