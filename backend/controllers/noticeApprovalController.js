
const Notice = require("../models/Notice");
const generateResponse = require("../utils/generateResponse");
const generateActivityLog = require("../utils/generateActivityLog");
const generateNotification = require("../utils/generateNotification");

// View Pending Notices
const getPendingNotices = async (req, res) => {
  try {
    const notices = await Notice.find({
      approvalStatus: "pending"
    })
      .populate("catId", "catgName")
      .populate("createBy", "name email");

    return generateResponse(
      res, 200, true, "Pending notices fetched successfully", notices
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Approve Notice
const approveNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "approved" },
      { new: true }
    );

    if (!notice) {
      return generateResponse(res, 404, false, "Notice not found");
    }

    await generateActivityLog(
      req.user._id,
      "Approve Notice",
      `Admin approved notice ${notice.title}`
    );
    await generateNotification(notice.createBy, "Notice approved", `Your notice “${notice.title}” was approved.`)
      .catch((notificationError) => console.error("Could not create user notification:", notificationError.message));

    return generateResponse(
      res, 200, true, "Notice approved successfully", notice
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Reject Notice
const rejectNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "rejected" },
      { new: true }
    );

    if (!notice) {
      return generateResponse(res, 404, false, "Notice not found");
    }

    await generateActivityLog(
      req.user._id,
      "Reject Notice",
      `Admin rejected notice ${notice.title}`
    );
    await generateNotification(notice.createBy, "Notice rejected", `Your notice “${notice.title}” was rejected.`)
      .catch((notificationError) => console.error("Could not create user notification:", notificationError.message));

    return generateResponse(
      res, 200, true, "Notice rejected successfully", notice
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// View Notice History
const getNoticeHistory = async (req, res) => {
  try {
    const notices = await Notice.find({
      approvalStatus: { $in: ["approved", "rejected"] }
    })
      .populate("catId", "catgName")
      .populate("createBy", "name");

    return generateResponse(
      res, 200, true, "Notice history fetched successfully", notices
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  getPendingNotices,
  approveNotice,
  rejectNotice,
  getNoticeHistory
};
