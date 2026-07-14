const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { authLimiter } = require("../middleware/rateLimiter");

const {
  registerValidation,
  loginValidation,
} = require("../validators/authValidator");

const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  changePassword,
  logoutUser,
} = require("../controllers/authController");

/*
=========================================
Public Routes
=========================================
*/

// Register User
router.post(
  "/register",
  authLimiter,
  registerValidation,
  validate,
  registerUser
);

// Login User
router.post(
  "/login",
  authLimiter,
  loginValidation,
  validate,
  loginUser
);

/*
=========================================
Protected Routes
=========================================
*/

// Get Logged-in User Profile
router.get(
  "/profile",
  protect,
  getProfile
);

// Update Profile
router.put(
  "/profile",
  protect,
  updateProfile
);

// Change Password
router.put(
  "/change-password",
  protect,
  changePassword
);

// Logout
router.post(
  "/logout",
  protect,
  logoutUser
);

module.exports = router;