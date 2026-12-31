
const SavedNotice = require("../models/SavedNotice");
const Notice = require("../models/Notice");
const generateResponse = require("../utils/generateResponse");

// Save Notice
const saveNotice = async (req, res) => {
  try {
    const { noticeId } = req.body;

    if (!noticeId) {
      return generateResponse(
        res, 400, false, "Notice ID is required"
      );
    }

    const notice = await Notice.findById(noticeId);

    if (!notice || notice.approvalStatus !== "approved") {
      return generateResponse(
        res, 404, false, "Notice not found"
      );
    }

    const existingSavedNotice = await SavedNotice.findOne({
      userId: req.user._id,
      noticeId
    });

    if (existingSavedNotice) {
      return generateResponse(
        res, 400, false, "Notice already saved"
      );
    }

    const savedNotice = await SavedNotice.create({
      userId: req.user._id,
      noticeId
    });

    return generateResponse(
      res, 201, true, "Notice saved successfully", savedNotice
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// View Saved Notices
const getSavedNotices = async (req, res) => {
  try {
    const savedNotices = await SavedNotice.find({
      userId: req.user._id
    }).populate({
      path: "noticeId",
      populate: {
        path: "catId",
        select: "catgName"
      }
    });

    return generateResponse(
      res, 200, true, "Saved notices fetched successfully", savedNotices
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Remove Saved Notice
const removeSavedNotice = async (req, res) => {
  try {
    const savedNotice = await SavedNotice.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!savedNotice) {
      return generateResponse(
        res, 404, false, "Saved notice not found"
      );
    }

    return generateResponse(
      res, 200, true, "Saved notice removed successfully"
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  saveNotice,
  getSavedNotices,
  removeSavedNotice
};
