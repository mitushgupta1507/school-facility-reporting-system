const express = require("express");

const router = express.Router();

const {
  createIssue,
  getIssues,
  getIssue,
  updateIssue,
  deleteIssue,
  updateStatus,
  assignIssue,
  dashboardStats,
} = require("../controllers/issueController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

/*
=========================================
Public Routes
=========================================
*/

router.get("/", getIssues);
router.get("/dashboard/stats", dashboardStats);
router.get("/:id", getIssue);

/*
=========================================
Protected Routes
=========================================
*/

router.post(
  "/",
  protect,
  authorize("Parent", "Teacher", "Admin"),
  createIssue
);

router.put(
  "/:id",
  protect,
  authorize("Teacher", "Admin"),
  updateIssue
);

router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  deleteIssue
);

router.patch(
  "/:id/status",
  protect,
  authorize("Teacher", "Admin"),
  updateStatus
);

router.patch(
  "/:id/assign",
  protect,
  authorize("Admin"),
  assignIssue
);

module.exports = router;