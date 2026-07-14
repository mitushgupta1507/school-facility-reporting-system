const asyncHandler = require("express-async-handler");

const User = require("../models/User");
const generateToken = require("../utils/generateToken");

/**
 * @desc    Register User
 * @route   POST /api/auth/register
 * @access  Public
 */
const registerUser = asyncHandler(async (req, res) => {
  const {
    fullName,
    email,
    password,
    role,
    schoolId,
    phone,
  } = req.body;

  if (
    !fullName ||
    !email ||
    !password ||
    !schoolId
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required fields.",
    });
  }

  const existingUser = await User.findOne({
    email: email.toLowerCase(),
  });

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: "Email already registered.",
    });
  }

  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    password,
    role: role || "Parent",
    schoolId,
    phone,
  });

  const token = generateToken(user._id);

  res.status(201).json({
    success: true,
    message: "Registration successful.",
    token,
    user,
  });
});

/**
 * @desc    Login User
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  const user = await User.findOne({
    email: email.toLowerCase(),
  }).select("+password");

  console.log("====================================");
  console.log("Searching Email :", email);
  console.log("User Found :", !!user);

  if (!user) {
    console.log("User not found");
    console.log("====================================");

    return res.status(401).json({
      success: false,
      message: "Invalid email or password.",
    });
  }

  console.log("Stored Email :", user.email);
  console.log("Entered Password :", password);
  console.log("Stored Password :", user.password);

  const isPasswordMatched = await user.comparePassword(password);

  console.log("Password Matched :", isPasswordMatched);
  console.log("====================================");

  if (!isPasswordMatched) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password.",
    });
  }

  if (!user.isActive) {
    return res.status(403).json({
      success: false,
      message: "Your account has been deactivated.",
    });
  }

  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user._id);

  res.status(200).json({
    success: true,
    message: "Login successful.",
    token,
    user,
  });
});

/**
 * @desc    Get Logged-in User Profile
 * @route   GET /api/auth/profile
 * @access  Private
 */
const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

/**
 * @desc    Update Profile
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  user.fullName = req.body.fullName || user.fullName;
  user.phone = req.body.phone || user.phone;
  user.schoolId = req.body.schoolId || user.schoolId;
  user.profileImage = req.body.profileImage || user.profileImage;

  await user.save();

  res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    user,
  });
});

/**
 * @desc    Change Password
 * @route   PUT /api/auth/change-password
 * @access  Private
 */
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select("+password");

  const isMatched = await user.comparePassword(currentPassword);

  if (!isMatched) {
    return res.status(400).json({
      success: false,
      message: "Current password is incorrect.",
    });
  }

  user.password = newPassword;

  await user.save();

  res.status(200).json({
    success: true,
    message: "Password changed successfully.",
  });
});

/**
 * @desc    Logout User
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logoutUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful.",
  });
});
/**
 * @desc Update User Role
 * @route PATCH /api/users/:id/role
 */
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const allowedRoles = ["Parent", "Teacher", "Admin"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role.",
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    user.role = role;

    await user.save();

    res.status(200).json({
      success: true,
      message: "User role updated successfully.",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Activate / Deactivate User
 * @route PATCH /api/users/:id/status
 */
exports.updateUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    user.isActive = isActive;

    await user.save();

    res.status(200).json({
      success: true,
      message: "User status updated successfully.",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  changePassword,
  logoutUser,
};