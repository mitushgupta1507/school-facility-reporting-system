const express = require("express");
const router = express.Router();

const {
  getDashboardSummary,
  getIssueStatusAnalytics,
  getCategoryAnalytics,
  getPriorityAnalytics,
  getRecentIssues,
} = require("../controllers/dashboardController");

router.get("/summary", getDashboardSummary);

router.get("/issues/status", getIssueStatusAnalytics);

router.get("/issues/category", getCategoryAnalytics);

router.get("/issues/priority", getPriorityAnalytics);

router.get("/recent-issues", getRecentIssues);

module.exports = router;