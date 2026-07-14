const express = require("express");

const router = express.Router();

const {
  addComment,
  getComments,
  deleteComment,
} = require("../controllers/commentController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

/*
=========================================
Protected Routes
=========================================
*/

// Add Comment
router.post(
  "/",
  protect,
  authorize("Parent", "Teacher", "Admin"),
  addComment
);

// Get Comments of an Issue
router.get(
  "/:issueId",
  protect,
  getComments
);

// Delete Comment
router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  deleteComment
);

module.exports = router;