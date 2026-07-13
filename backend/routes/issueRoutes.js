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

// Dashboard
router.get("/dashboard/stats", dashboardStats);

// CRUD
router.post("/", createIssue);

router.get("/", getIssues);

router.get("/:id", getIssue);

router.put("/:id", updateIssue);

router.delete("/:id", deleteIssue);

// Status Update
router.patch("/:id/status", updateStatus);

// Assign Staff
router.patch("/:id/assign", assignIssue);

module.exports = router;