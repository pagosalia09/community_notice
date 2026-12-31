
const Notice = require("../models/Notice");
const User = require("../models/User");
const generateResponse = require("../utils/generateResponse");
const generateActivityLog = require("../utils/generateActivityLog");
const generateNotification = require("../utils/generateNotification");

// Add Notice
const addNotice = async (req, res) => {
  try {
    const { title, description, catId, publishDate, expiryDate } = req.body;

    if (!title || !description || !catId || !publishDate || !expiryDate) {
      return generateResponse(res, 400, false, "All fields are required");
    }

    if (new Date(expiryDate) < new Date(publishDate)) {
      return generateResponse(res, 400, false, "Expiry date must be after publish date");
    }

    const approvalStatus = req.user.role === "admin" ? "approved" : "pending";

    const notice = await Notice.create({
      title,
      description,
      catId,
      createBy: req.user._id,
      approvalStatus,
      publishDate,
      expiryDate
    });

    if (req.user.role === "admin") {
      await generateActivityLog(
        req.user._id,
        "Add Notice",
        `Admin added notice ${title}`
      );
    } else {
      const admins = await User.find({ role: "admin", status: "active" }).select("_id");
      await Promise.all(admins.map((admin) =>
        generateNotification(admin._id, "Notice awaiting approval", `${req.user.name} submitted “${title}”.`)
          .catch((notificationError) => console.error("Could not create admin notification:", notificationError.message))
      ));
    }

    return generateResponse(res, 201, true, "Notice added successfully", notice);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Get All Approved Notices
const getAllNotices = async (req, res) => {
  try {
    const notices = await Notice.find({
      approvalStatus: "approved",
      publishDate: { $lte: new Date() },
      expiryDate: { $gte: new Date() }
    })
      .populate("catId", "catgName")
      .populate("createBy", "name");

    return generateResponse(res, 200, true, "Notices fetched successfully", notices);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Get Notice Details
const getNoticeDetails = async (req, res) => {
  try {
    const notice = await Notice.findOne({
      _id: req.params.id,
      approvalStatus: "approved"
    })
      .populate("catId", "catgName")
      .populate("createBy", "name");

    if (!notice) {
      return generateResponse(res, 404, false, "Notice not found");
    }

    return generateResponse(res, 200, true, "Notice details fetched successfully", notice);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Update Own Notice
const updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findOne({
      _id: req.params.id,
      createBy: req.user._id,
      approvalStatus: { $ne: "approved" }
    });

    if (!notice) {
      return generateResponse(res, 404, false, "Notice not found or cannot be edited");
    }

    const { title, description, catId, publishDate, expiryDate } = req.body;

    notice.title = title ?? notice.title;
    notice.description = description ?? notice.description;
    notice.catId = catId ?? notice.catId;
    notice.publishDate = publishDate ?? notice.publishDate;
    notice.expiryDate = expiryDate ?? notice.expiryDate;

    await notice.save();

    return generateResponse(res, 200, true, "Notice updated successfully", notice);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Delete Own Notice
const deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findOneAndDelete({
      _id: req.params.id,
      createBy: req.user._id,
      approvalStatus: { $ne: "approved" }
    });

    if (!notice) {
      return generateResponse(res, 404, false, "Notice not found or cannot be deleted");
    }

    return generateResponse(res, 200, true, "Notice deleted successfully");
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Search Notices
const searchNotices = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const notices = await Notice.find({
      approvalStatus: "approved",
      title: { $regex: keyword, $options: "i" }
    }).populate("catId", "catgName");

    return generateResponse(res, 200, true, "Search results fetched", notices);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Filter Notices by Category
const filterNotices = async (req, res) => {
  try {
    const { catId } = req.query;

    const filter = { approvalStatus: "approved" };

    if (catId) {
      filter.catId = catId;
    }

    const notices = await Notice.find(filter).populate("catId", "catgName");

    return generateResponse(res, 200, true, "Filtered notices fetched", notices);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Get My Notices
const getMyNotices = async (req, res) => {
  try {
    const notices = await Notice.find({ createBy: req.user._id })
      .populate("catId", "catgName");

    return generateResponse(res, 200, true, "My notices fetched successfully", notices);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Admin notice management
const getManagedNotices = async (req, res) => {
  try {
    const notices = await Notice.find()
      .sort({ publishDate: -1 })
      .populate("catId", "catgName")
      .populate("createBy", "name email");

    return generateResponse(res, 200, true, "Notices fetched successfully", notices);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

const updateManagedNotice = async (req, res) => {
  try {
    const { title, description, catId, publishDate, expiryDate } = req.body;
    if (!title || !description || !catId || !publishDate || !expiryDate) {
      return generateResponse(res, 400, false, "All fields are required");
    }
    if (new Date(expiryDate) < new Date(publishDate)) {
      return generateResponse(res, 400, false, "Expiry date must be after publish date");
    }

    const notice = await Notice.findById(req.params.id);
    if (!notice) return generateResponse(res, 404, false, "Notice not found");

    notice.title = title;
    notice.description = description;
    notice.catId = catId;
    notice.publishDate = publishDate;
    notice.expiryDate = expiryDate;
    await notice.save();
    await notice.populate("catId", "catgName");
    await notice.populate("createBy", "name email");

    await generateActivityLog(req.user._id, "Update Notice", `Admin updated notice ${notice.title}`);
    return generateResponse(res, 200, true, "Notice updated successfully", notice);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

const deleteManagedNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) return generateResponse(res, 404, false, "Notice not found");

    await generateActivityLog(req.user._id, "Delete Notice", `Admin deleted notice ${notice.title}`);
    return generateResponse(res, 200, true, "Notice deleted successfully");
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  addNotice,
  getAllNotices,
  getNoticeDetails,
  updateNotice,
  deleteNotice,
  searchNotices,
  filterNotices,
  getMyNotices,
  getManagedNotices,
  updateManagedNotice,
  deleteManagedNotice
};
