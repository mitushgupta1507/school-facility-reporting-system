const Issue = require("../models/Issue");
const School = require("../models/School");
const User = require("../models/User");
const Category = require("../models/Category");

/*
===========================================
Dashboard Summary
GET /api/dashboard/summary
===========================================
*/
exports.getDashboardSummary = async (req, res) => {
  try {
    const [
      totalSchools,
      totalUsers,
      totalIssues,
      pendingIssues,
      inProgressIssues,
      resolvedIssues,
      criticalIssues,
      totalCategories,
    ] = await Promise.all([
      School.countDocuments(),
      User.countDocuments(),
      Issue.countDocuments(),
      Issue.countDocuments({ status: "Pending" }),
      Issue.countDocuments({ status: "In Progress" }),
      Issue.countDocuments({ status: "Resolved" }),
      Issue.countDocuments({ priority: "Critical" }),
      Category.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      summary: {
        totalSchools,
        totalUsers,
        totalIssues,
        pendingIssues,
        inProgressIssues,
        resolvedIssues,
        criticalIssues,
        totalCategories,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
/*
===========================================
Issue Status Analytics
GET /api/dashboard/issues/status
===========================================
*/
exports.getIssueStatusAnalytics = async (req, res) => {
  try {
    const data = await Issue.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      analytics: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
/*
===========================================
Category Analytics
GET /api/dashboard/issues/category
===========================================
*/
exports.getCategoryAnalytics = async (req, res) => {
  try {
    const data = await Issue.aggregate([
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "category",
        },
      },
      {
        $unwind: "$category",
      },
      {
        $group: {
          _id: "$category.categoryName",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      analytics: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
/*
===========================================
Priority Analytics
GET /api/dashboard/issues/priority
===========================================
*/
exports.getPriorityAnalytics = async (req, res) => {
  try {
    const data = await Issue.aggregate([
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      analytics: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
/*
===========================================
Recent Issues
GET /api/dashboard/recent-issues
===========================================
*/
exports.getRecentIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("school", "schoolName")
      .populate("category", "categoryName")
      .populate("reportedBy", "fullName")
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      count: issues.length,
      issues,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};