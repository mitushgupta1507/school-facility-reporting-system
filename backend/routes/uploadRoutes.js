const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const { uploadImage } = require("../controllers/uploadController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

/*
=========================================
Protected Upload Route
=========================================
*/

router.post(
  "/",
  protect,
  authorize("Parent", "Teacher", "Admin"),
  upload.single("image"),
  uploadImage
);

module.exports = router;