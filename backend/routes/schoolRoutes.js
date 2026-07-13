const express = require("express");

const {
  createSchool,
  getSchools,
  getSchoolById,
  updateSchool,
  deleteSchool,
} = require("../controllers/schoolController");

const router = express.Router();

/**
 * School Routes
 */

// Create School
router.post("/", createSchool);

// Get All Schools
router.get("/", getSchools);

// Get School By ID
router.get("/:id", getSchoolById);

// Update School
router.put("/:id", updateSchool);

// Delete School
router.delete("/:id", deleteSchool);

module.exports = router;