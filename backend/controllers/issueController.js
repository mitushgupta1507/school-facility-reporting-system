const Issue = require("../models/Issue");

/**
 * @desc Create Issue
 * @route POST /api/issues
 */
exports.createIssue = async (req, res) => {
  try {
    const issue = await Issue.create(req.body);

    res.status(201).json({
      success: true,
      message: "Issue reported successfully.",
      issue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Get All Issues (Search + Filter + Pagination + Sorting)
 * @route GET /api/issues
 */
exports.getIssues = async (req, res) => {
  try {
    const {
      search,
      status,
      priority,
      category,
      school,
      page = 1,
      limit = 10,
      sort = "newest",
    } = req.query;

    const query = {
      isDeleted: false,
    };

    // Search
    if (search) {
      query.$or = [
        {
          issueTitle: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Filters
    if (status) query.status = status;

    if (priority) query.priority = priority;

    if (category) query.category = category;

    if (school) query.school = school;

    // Sorting
    let sortOption = {};

    switch (sort) {
      case "oldest":
        sortOption = { createdAt: 1 };
        break;

      case "priority":
        sortOption = { priority: -1 };
        break;

      default:
        sortOption = { createdAt: -1 };
    }

    const total = await Issue.countDocuments(query);

    const issues = await Issue.find(query)
      .populate("school", "schoolName")
      .populate("category", "categoryName")
      .populate("reportedBy", "fullName email role")
      .populate("assignedTo", "fullName email role")
      .sort(sortOption)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      total,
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

/**
 * @desc Get Single Issue
 * @route GET /api/issues/:id
 */
exports.getIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate("school")
      .populate("category")
      .populate("reportedBy", "-password")
      .populate("assignedTo", "-password");

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    res.status(200).json({
      success: true,
      issue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Update Issue
 * @route PUT /api/issues/:id
 */
exports.updateIssue = async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Issue updated successfully.",
      issue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Delete Issue
 * @route DELETE /api/issues/:id
 */
exports.deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    await issue.deleteOne();

    res.status(200).json({
      success: true,
      message: "Issue deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Update Issue Status
 * @route PATCH /api/issues/:id/status
 */
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    issue.status = status;

    if (status === "Resolved") {
      issue.resolvedAt = new Date();
    }

    await issue.save();

    res.status(200).json({
      success: true,
      message: "Status updated successfully.",
      issue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Assign Issue
 * @route PATCH /api/issues/:id/assign
 */
exports.assignIssue = async (req, res) => {
  try {
    const { assignedTo } = req.body;

    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    issue.assignedTo = assignedTo;

    await issue.save();

    res.status(200).json({
      success: true,
      message: "Issue assigned successfully.",
      issue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Dashboard Statistics
 * @route GET /api/issues/dashboard/stats
 */
exports.dashboardStats = async (req, res) => {
  try {
    const total = await Issue.countDocuments();

    const pending = await Issue.countDocuments({
      status: "Pending",
    });

    const progress = await Issue.countDocuments({
      status: "In Progress",
    });

    const resolved = await Issue.countDocuments({
      status: "Resolved",
    });

    const rejected = await Issue.countDocuments({
      status: "Rejected",
    });

    res.status(200).json({
      success: true,
      stats: {
        total,
        pending,
        progress,
        resolved,
        rejected,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};