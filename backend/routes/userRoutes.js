const express = require("express");

const router = express.Router();

const {
  getProfile,
  updateProfile,
  changePassword,
  getUsers,
  getUser,
  deleteUser,
  updateUserRole,
  updateUserStatus,
} = require("../controllers/userController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

/*
=================================================
Authenticated User Routes
=================================================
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

/*
=================================================
Admin Routes
=================================================
*/

// Get All Users
router.get(
  "/",
  protect,
  authorize("Admin"),
  getUsers
);

// Get User By ID
router.get(
  "/:id",
  protect,
  authorize("Admin"),
  getUser
);

// Update User Role
router.patch(
  "/:id/role",
  protect,
  authorize("Admin"),
  updateUserRole
);

// Activate / Deactivate User
router.patch(
  "/:id/status",
  protect,
  authorize("Admin"),
  updateUserStatus
);

// Delete User
router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  deleteUser
);

module.exports = router;